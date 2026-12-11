import { CapacitorHttp, type HttpResponse } from '@capacitor/core';
import type { RealtimeChannel } from '@supabase/supabase-js';
import supabaseSchemaSql from '../../supabase/schema.sql?raw';
import {
  APP_SIGNATURE,
  clearRuntimeSupabaseConfig,
  getActiveSupabaseAnonKey,
  getActiveSupabaseUrl,
  getApiBaseUrl,
  getSupabaseClient,
  hydrateSupabaseConfigFromServer,
  isCapacitorNative,
  isDatabaseConnectionError,
  isSupabaseReady,
  isValidSupabaseAnonKey,
  isValidSupabaseUrl,
  notifyDatabaseDisconnected,
  resolveApiUrl,
  setRuntimeSupabaseConfig,
  subscribeAppCacheClear,
  subscribeSupabaseConfigChange,
} from './supabaseClient';
import type {
  ActionType,
  AdminApproveOrderResult,
  AdminClientRow,
  AdminCustomerDetailResponse,
  AdminCustomersResponse,
  AdminDashboardResponse,
  AdminOverviewResponse,
  AdminSession,
  ClientCloudSyncSnapshot,
  ClientStatusResponse,
  ClientSyncEventPayload,
  CoinLog,
  CoinOrder,
  CoinPackage,
  CustomerFilterType,
  DashboardMetricKey,
  OrderChartBucket,
  OrderStatus,
} from './types';

const PACKAGES_CACHE_KEY = 'cs_packages_cache_v3';
const PACKAGES_CACHE_TTL_MS = 5 * 60 * 1000;
const DASHBOARD_CACHE_KEY = 'cs_dashboard_cache_v3';
const DASHBOARD_CACHE_TTL_MS = 2 * 60 * 1000;
const CLIENT_CLOUD_SNAPSHOT_KEY = 'cs_client_cloud_snapshot_v1';
const CLIENT_SYNC_TICK_KEY = 'cs_client_sync_tick_v1';
const CLIENT_SYNC_EVENT = 'mahika:cloud-config-updated';
const CLIENT_SYNC_CHANNEL = 'mahika_client_cloud_sync';
const SUPABASE_REALTIME_SYNC_CHANNEL = 'mahika-client-sync';

const ADMIN_ORDER_EVENT = 'mahika:new-admin-order';
const ADMIN_ORDER_CHANNEL = 'mahika_admin_orders_channel';
const ADMIN_ORDER_TICK_KEY = 'cs_admin_order_tick_v1';
const SUPABASE_ADMIN_ORDERS_CHANNEL = 'mahika-admin-orders';

const LAST_PING_YMD_KEY = 'cs_last_daily_ping_ymd_v1';
const LAST_PING_INFO_KEY = 'cs_last_daily_ping_info_v1';

interface CachedEntry<T> {
  data: T;
  expiresAt: number;
}

function readLocalCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedEntry<T>;
    if (!parsed || typeof parsed.expiresAt !== 'number' || Date.now() > parsed.expiresAt) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeLocalCache<T>(key: string, data: T, ttlMs: number): void {
  try {
    const payload: CachedEntry<T> = {
      data,
      expiresAt: Date.now() + ttlMs,
    };
    localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // Abaikan jika WebView memblokir localStorage
  }
}

export function invalidatePackagesCache(): void {
  try {
    localStorage.removeItem(PACKAGES_CACHE_KEY);
  } catch {
    // Abaikan
  }
}

export function readClientCloudSnapshot(): ClientCloudSyncSnapshot | null {
  try {
    const raw = localStorage.getItem(CLIENT_CLOUD_SNAPSHOT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ClientCloudSyncSnapshot;
  } catch {
    return null;
  }
}

export function writeClientCloudSnapshot(
  patch: Partial<ClientCloudSyncSnapshot>
): ClientCloudSyncSnapshot {
  const prev = readClientCloudSnapshot();
  const next: ClientCloudSyncSnapshot = {
    packages: patch.packages ?? prev?.packages ?? [],
    payment_info: patch.payment_info !== undefined ? patch.payment_info : prev?.payment_info ?? null,
    maintenance_mode:
      patch.maintenance_mode !== undefined ? patch.maintenance_mode : prev?.maintenance_mode ?? false,
    config_updated_at: patch.config_updated_at ?? prev?.config_updated_at ?? '',
    synced_at: patch.synced_at ?? new Date().toISOString(),
  };
  try {
    localStorage.setItem(CLIENT_CLOUD_SNAPSHOT_KEY, JSON.stringify(next));
  } catch {
    // Abaikan jika WebView memblokir localStorage
  }
  return next;
}

type ClientSyncListener = (payload: ClientSyncEventPayload) => void;

const syncListeners = new Set<ClientSyncListener>();
let sharedBroadcastChannel: BroadcastChannel | null = null;
let sharedEventSource: EventSource | null = null;
let sharedRealtimeChannel: RealtimeChannel | null = null;
let sharedRealtimeClientRef: unknown = null;
let transportAttached = false;

function dispatchSyncToListeners(payload: ClientSyncEventPayload): void {
  for (const listener of syncListeners) {
    try {
      listener(payload);
    } catch {
      // Abaikan error listener individual
    }
  }
}

function parseSyncPayload(raw: unknown): ClientSyncEventPayload {
  const nowIso = new Date().toISOString();
  if (raw && typeof raw === 'object') {
    const obj = raw as Partial<ClientSyncEventPayload>;
    if (obj.event && obj.reason) {
      return {
        reason: obj.reason,
        event: obj.event,
        no_wa: obj.no_wa,
        order_code: obj.order_code,
        package_name: obj.package_name,
        package_type: obj.package_type,
        coin_amount: obj.coin_amount,
        duration_months: obj.duration_months,
        settled_cadangan: obj.settled_cadangan,
        total_coins: obj.total_coins,
        synced_at: obj.synced_at || nowIso,
      };
    }
  }
  return {
    reason: 'config-updated',
    event: 'CONFIG_UPDATED',
    synced_at: nowIso,
  };
}

function ensureRealtimeSyncChannel() {
  const client = getSupabaseClient();
  if (!isSupabaseReady() || !client) return null;
  if (sharedRealtimeChannel && sharedRealtimeClientRef === client) return sharedRealtimeChannel;
  if (sharedRealtimeChannel && sharedRealtimeClientRef && sharedRealtimeClientRef !== client) {
    try {
      void (sharedRealtimeClientRef as { removeChannel?: (ch: RealtimeChannel) => Promise<unknown> }).removeChannel?.(sharedRealtimeChannel);
    } catch {
      // Abaikan
    }
    sharedRealtimeChannel = null;
  }
  try {
    const ch = client
      .channel(SUPABASE_REALTIME_SYNC_CHANNEL, {
        config: { broadcast: { self: false } },
      })
      .on('broadcast', { event: 'sync' }, (msg) => {
        dispatchSyncToListeners(parseSyncPayload(msg.payload));
      })
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'coin_packages' },
        () => {
          invalidatePackagesCache();
          dispatchSyncToListeners({
            reason: 'packages-updated',
            event: 'CONFIG_UPDATED',
            synced_at: new Date().toISOString(),
          });
        }
      )
      .subscribe();
    sharedRealtimeChannel = ch;
    sharedRealtimeClientRef = client;
    return ch;
  } catch {
    return null;
  }
}

function attachSharedSyncTransports(): void {
  if (transportAttached || typeof window === 'undefined') return;
  transportAttached = true;

  window.addEventListener(CLIENT_SYNC_EVENT, ((e: Event) => {
    const detail = (e as CustomEvent<ClientSyncEventPayload>).detail;
    dispatchSyncToListeners(parseSyncPayload(detail));
  }) as EventListener);

  window.addEventListener('storage', (e: StorageEvent) => {
    if (e.key === CLIENT_SYNC_TICK_KEY && e.newValue) {
      try {
        dispatchSyncToListeners(parseSyncPayload(JSON.parse(e.newValue)));
        return;
      } catch {
        // Fallback ke event default
      }
    }
    if (e.key === CLIENT_SYNC_TICK_KEY || e.key === CLIENT_CLOUD_SNAPSHOT_KEY) {
      dispatchSyncToListeners({
        reason: 'config-updated',
        event: 'CONFIG_UPDATED',
        synced_at: new Date().toISOString(),
      });
    }
  });

  try {
    if (typeof BroadcastChannel !== 'undefined') {
      sharedBroadcastChannel = new BroadcastChannel(CLIENT_SYNC_CHANNEL);
      sharedBroadcastChannel.onmessage = (msg) => {
        dispatchSyncToListeners(parseSyncPayload(msg.data));
      };
    }
  } catch {
    sharedBroadcastChannel = null;
  }

  if (isSupabaseReady() && getSupabaseClient()) {
    ensureRealtimeSyncChannel();
  } else if (typeof EventSource !== 'undefined' && (!isCapacitorNative() || Boolean(getApiBaseUrl()))) {
    try {
      sharedEventSource = new EventSource(resolveApiUrl('/api/events/client-sync'));
      sharedEventSource.addEventListener('client-sync', (evt) => {
        try {
          const data = JSON.parse((evt as MessageEvent<string>).data);
          dispatchSyncToListeners(parseSyncPayload(data));
        } catch {
          // Abaikan payload malformed
        }
      });
    } catch {
      sharedEventSource = null;
    }
  }
}

export function broadcastClientCloudSync(
  reason = 'config-updated',
  detail?: Partial<Omit<ClientSyncEventPayload, 'reason' | 'synced_at'>>
): void {
  const payload: ClientSyncEventPayload = {
    reason,
    event: detail?.event ?? 'CONFIG_UPDATED',
    no_wa: detail?.no_wa,
    order_code: detail?.order_code,
    package_name: detail?.package_name,
    package_type: detail?.package_type,
    coin_amount: detail?.coin_amount,
    duration_months: detail?.duration_months,
    settled_cadangan: detail?.settled_cadangan,
    total_coins: detail?.total_coins,
    synced_at: new Date().toISOString(),
  };

  try {
    localStorage.setItem(CLIENT_SYNC_TICK_KEY, JSON.stringify(payload));
  } catch {
    // Abaikan
  }
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(CLIENT_SYNC_CHANNEL);
      ch.postMessage(payload);
      ch.close();
    }
  } catch {
    // Abaikan jika BroadcastChannel tidak didukung
  }
  try {
    window.dispatchEvent(new CustomEvent(CLIENT_SYNC_EVENT, { detail: payload }));
  } catch {
    // Abaikan
  }

  const realtimeCh = ensureRealtimeSyncChannel();
  if (realtimeCh) {
    realtimeCh
      .send({
        type: 'broadcast',
        event: 'sync',
        payload,
      })
      .catch(() => {
        // Abaikan jika broadcast sedang reconnect
      });
  }
}

export function subscribeClientCloudSync(onSync: ClientSyncListener): () => void {
  attachSharedSyncTransports();
  syncListeners.add(onSync);
  return () => {
    syncListeners.delete(onSync);
  };
}

export interface AdminNewOrderSignal {
  order_id?: string;
  order_code?: string;
  package_name?: string;
  amount_idr?: number;
  created_at?: string;
}

type AdminNewOrderListener = (signal: AdminNewOrderSignal) => void;
const adminOrderListeners = new Set<AdminNewOrderListener>();
let adminOrderBroadcastChannel: BroadcastChannel | null = null;
let adminOrderEventSource: EventSource | null = null;
let adminOrderRealtimeChannel: RealtimeChannel | null = null;
let adminOrderRealtimeClientRef: unknown = null;
let adminOrderTransportAttached = false;

subscribeAppCacheClear(() => {
  invalidatePackagesCache();
  invalidateDashboardCache();
  try {
    localStorage.removeItem(LAST_PING_YMD_KEY);
    localStorage.removeItem(LAST_PING_INFO_KEY);
  } catch {
    // Abaikan
  }
});

subscribeSupabaseConfigChange(() => {
  invalidatePackagesCache();
  invalidateDashboardCache();
  try {
    localStorage.removeItem(LAST_PING_YMD_KEY);
    localStorage.removeItem(LAST_PING_INFO_KEY);
  } catch {
    // Abaikan
  }
  if (sharedRealtimeChannel && sharedRealtimeClientRef) {
    try {
      void (sharedRealtimeClientRef as { removeChannel?: (ch: RealtimeChannel) => Promise<unknown> }).removeChannel?.(sharedRealtimeChannel);
    } catch {
      // Abaikan
    }
  }
  sharedRealtimeChannel = null;
  sharedRealtimeClientRef = null;
  if (adminOrderRealtimeChannel && adminOrderRealtimeClientRef) {
    try {
      void (adminOrderRealtimeClientRef as { removeChannel?: (ch: RealtimeChannel) => Promise<unknown> }).removeChannel?.(adminOrderRealtimeChannel);
    } catch {
      // Abaikan
    }
  }
  adminOrderRealtimeChannel = null;
  adminOrderRealtimeClientRef = null;

  if (syncListeners.size > 0 && isSupabaseReady()) {
    ensureRealtimeSyncChannel();
  }
  if (adminOrderListeners.size > 0 && isSupabaseReady()) {
    ensureAdminOrderRealtimeChannel();
  }
});

function dispatchAdminOrderSignal(raw: unknown): void {
  const signal: AdminNewOrderSignal =
    raw && typeof raw === 'object' ? (raw as AdminNewOrderSignal) : {};
  for (const listener of adminOrderListeners) {
    try {
      listener(signal);
    } catch {
      // Abaikan error listener
    }
  }
}

function ensureAdminOrderRealtimeChannel() {
  const client = getSupabaseClient();
  if (!isSupabaseReady() || !client) return null;
  if (adminOrderRealtimeChannel && adminOrderRealtimeClientRef === client) return adminOrderRealtimeChannel;
  if (adminOrderRealtimeChannel && adminOrderRealtimeClientRef && adminOrderRealtimeClientRef !== client) {
    try {
      void (adminOrderRealtimeClientRef as { removeChannel?: (ch: RealtimeChannel) => Promise<unknown> }).removeChannel?.(adminOrderRealtimeChannel);
    } catch {
      // Abaikan
    }
    adminOrderRealtimeChannel = null;
  }
  try {
    const ch = client
      .channel(SUPABASE_ADMIN_ORDERS_CHANNEL, {
        config: { broadcast: { self: true } },
      })
      .on('broadcast', { event: 'new-order' }, (msg) => {
        dispatchAdminOrderSignal(msg.payload);
      })
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'order_push_signals' },
        (payload) => {
          dispatchAdminOrderSignal(payload.new);
        }
      )
      .subscribe();
    adminOrderRealtimeChannel = ch;
    adminOrderRealtimeClientRef = client;
    return ch;
  } catch {
    return null;
  }
}

function attachAdminOrderTransports(): void {
  if (adminOrderTransportAttached || typeof window === 'undefined') return;
  adminOrderTransportAttached = true;

  window.addEventListener(ADMIN_ORDER_EVENT, ((e: Event) => {
    dispatchAdminOrderSignal((e as CustomEvent<AdminNewOrderSignal>).detail);
  }) as EventListener);

  window.addEventListener('storage', (e: StorageEvent) => {
    if (e.key === ADMIN_ORDER_TICK_KEY && e.newValue) {
      try {
        dispatchAdminOrderSignal(JSON.parse(e.newValue));
      } catch {
        dispatchAdminOrderSignal({});
      }
    }
  });

  try {
    if (typeof BroadcastChannel !== 'undefined') {
      adminOrderBroadcastChannel = new BroadcastChannel(ADMIN_ORDER_CHANNEL);
      adminOrderBroadcastChannel.onmessage = (msg) => {
        dispatchAdminOrderSignal(msg.data);
      };
    }
  } catch {
    adminOrderBroadcastChannel = null;
  }

  if (isSupabaseReady() && getSupabaseClient()) {
    ensureAdminOrderRealtimeChannel();
  } else if (typeof EventSource !== 'undefined' && (!isCapacitorNative() || Boolean(getApiBaseUrl()))) {
    try {
      adminOrderEventSource = new EventSource(resolveApiUrl('/api/events/admin-orders'));
      adminOrderEventSource.addEventListener('new-order', (evt) => {
        try {
          dispatchAdminOrderSignal(JSON.parse((evt as MessageEvent<string>).data));
        } catch {
          dispatchAdminOrderSignal({});
        }
      });
    } catch {
      adminOrderEventSource = null;
    }
  }
}

export function broadcastAdminNewOrder(signal: AdminNewOrderSignal): void {
  const payload: AdminNewOrderSignal = {
    order_id: signal.order_id,
    order_code: signal.order_code,
    package_name: signal.package_name,
    amount_idr: signal.amount_idr,
    created_at: signal.created_at || new Date().toISOString(),
  };

  try {
    localStorage.setItem(ADMIN_ORDER_TICK_KEY, JSON.stringify(payload));
  } catch {
    // Abaikan
  }
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(ADMIN_ORDER_CHANNEL);
      ch.postMessage(payload);
      ch.close();
    }
  } catch {
    // Abaikan
  }
  try {
    window.dispatchEvent(new CustomEvent(ADMIN_ORDER_EVENT, { detail: payload }));
  } catch {
    // Abaikan
  }

  const realtimeCh = ensureAdminOrderRealtimeChannel();
  if (realtimeCh) {
    realtimeCh
      .send({
        type: 'broadcast',
        event: 'new-order',
        payload,
      })
      .catch(() => {});
  }
}

export function subscribeAdminNewOrders(onNewOrder: AdminNewOrderListener): () => void {
  attachAdminOrderTransports();
  adminOrderListeners.add(onNewOrder);
  return () => {
    adminOrderListeners.delete(onNewOrder);
  };
}

export function invalidateDashboardCache(): void {
  try {
    sessionStorage.removeItem(DASHBOARD_CACHE_KEY);
  } catch {
    // Abaikan
  }
}

function readDashboardCache(): AdminDashboardResponse | null {
  try {
    const raw = sessionStorage.getItem(DASHBOARD_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedEntry<AdminDashboardResponse>;
    if (!parsed || typeof parsed.expiresAt !== 'number' || Date.now() > parsed.expiresAt) {
      sessionStorage.removeItem(DASHBOARD_CACHE_KEY);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeDashboardCache(data: AdminDashboardResponse): void {
  try {
    const payload: CachedEntry<AdminDashboardResponse> = {
      data,
      expiresAt: Date.now() + DASHBOARD_CACHE_TTL_MS,
    };
    sessionStorage.setItem(DASHBOARD_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Abaikan jika WebView memblokir sessionStorage
  }
}

const ARRAY_RETURN_RPCS = new Set(['rpc_public_get_packages', 'rpc_client_get_logs']);

function normalizeRpcResult<T>(fnName: string, raw: unknown): T {
  let value: unknown = raw;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        value = JSON.parse(trimmed);
      } catch {
        // Biarkan apa adanya jika bukan JSON valid
      }
    }
  }
  if (!ARRAY_RETURN_RPCS.has(fnName) && Array.isArray(value) && value.length === 1) {
    value = value[0];
  }
  return value as T;
}

function formatSupabaseRpcError(rawMessage: string): string {
  const msg = rawMessage || 'Gagal berkomunikasi dengan server Supabase.';
  const lower = msg.toLowerCase();
  if (
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('load failed') ||
    lower.includes('fetch failed')
  ) {
    return 'SERVER_UNREACHABLE: Gagal terhubung ke server Supabase. Pastikan koneksi internet aktif dan proyek Supabase tidak sedang paused.';
  }
  if (lower.includes('invalid api key') || lower.includes('jwt')) {
    return 'SUPABASE_CONFIG_ERROR: Kunci API Supabase pada build aplikasi tidak valid atau kedaluwarsa.';
  }
  if (
    lower.includes('could not choose the best candidate function') ||
    lower.includes('pgrst203')
  ) {
    return 'SCHEMA_NOT_READY: Terdapat fungsi RPC ganda (overload) di Supabase. Jalankan ulang skrip supabase/schema.sql terbaru di SQL Editor Supabase.';
  }
  if (lower.includes('could not find the function') || lower.includes('pgrst202')) {
    return 'SCHEMA_NOT_READY: Fungsi RPC atau parameter di Supabase belum diperbarui. Jalankan ulang skrip supabase/schema.sql di SQL Editor Supabase.';
  }
  return msg;
}

export async function callRpc<T>(
  fnName: string,
  params: Record<string, unknown> = {},
  adminToken?: string
): Promise<T> {
  if (!isSupabaseReady()) {
    await hydrateSupabaseConfigFromServer(false);
  }
  const client = getSupabaseClient();
  if (isSupabaseReady() && client) {
    const rpcParams = adminToken ? { ...params, p_admin_token: adminToken } : params;
    try {
      const { data, error } = await client.rpc(fnName, rpcParams);
      if (error) {
        const formatted = formatSupabaseRpcError(error.message);
        if (isDatabaseConnectionError(formatted)) {
          notifyDatabaseDisconnected(formatted);
        }
        throw new Error(formatted);
      }
      return normalizeRpcResult<T>(fnName, data);
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : 'Gagal menghubungi server Supabase.';
      const formatted = formatSupabaseRpcError(rawMsg);
      if (isDatabaseConnectionError(formatted)) {
        notifyDatabaseDisconnected(formatted);
      }
      throw new Error(formatted);
    }
  }

  if (isCapacitorNative() && !getApiBaseUrl()) {
    const unconfMsg =
      'APK_BACKEND_UNCONFIGURED: Belum terhubung ke Supabase. Hubungkan proyek Supabase melalui halaman Hubungkan dengan Supabase.';
    notifyDatabaseDisconnected(unconfMsg);
    throw new Error(unconfMsg);
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (adminToken) {
    headers['Authorization'] = `Bearer ${adminToken}`;
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 30000);

  let response: Response;
  try {
    response = await fetch(resolveApiUrl(`/api/rpc/${encodeURIComponent(fnName)}`), {
      method: 'POST',
      headers,
      body: JSON.stringify(params),
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      const msg = 'TIMEOUT_NETWORK: Waktu tunggu koneksi server habis. Periksa kestabilan internet Anda.';
      notifyDatabaseDisconnected(msg);
      throw new Error(msg);
    }
    const msg = 'OFFLINE_NETWORK: Koneksi ke server gagal. Pastikan server aktif dan internet tersambung.';
    notifyDatabaseDisconnected(msg);
    throw new Error(msg);
  } finally {
    window.clearTimeout(timeoutId);
  }

  if (response.status === 413) {
    throw new Error(
      'PAYLOAD_TOO_LARGE: Ukuran gambar QR/Poster melebihi batas pengiriman server. Silakan pilih gambar yang lebih kecil.'
    );
  }

  const rawText = await response.text().catch(() => '');
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const trimmed = rawText.trim();

  if (trimmed.startsWith('<') || (!contentType.includes('application/json') && !trimmed.startsWith('{') && !trimmed.startsWith('['))) {
    const msg =
      'SERVER_INVALID_RESPONSE: Server mengembalikan halaman web (HTML), bukan API JSON. Pastikan APK terhubung ke Supabase atau URL server Coin Server yang benar.';
    notifyDatabaseDisconnected(msg);
    throw new Error(msg);
  }

  let payload: unknown = null;
  try {
    payload = trimmed ? JSON.parse(trimmed) : {};
  } catch {
    const msg = 'SERVER_INVALID_RESPONSE: Format JSON respons server tidak valid.';
    notifyDatabaseDisconnected(msg);
    throw new Error(msg);
  }

  if (!response.ok) {
    const errObj = payload && typeof payload === 'object' ? (payload as { error?: string }) : {};
    const msg = errObj.error || `Permintaan server gagal (${response.status})`;
    if (isDatabaseConnectionError(msg) || response.status >= 502) {
      notifyDatabaseDisconnected(msg);
    }
    throw new Error(msg);
  }

  return normalizeRpcResult<T>(fnName, payload);
}

export interface ServerKeepaliveStatus {
  ok: boolean;
  mode: 'supabase' | 'sandbox' | 'unconfigured';
  server_time_jakarta: string;
  detail: string;
  checked_at: string;
}

export async function pingServerKeepalive(): Promise<ServerKeepaliveStatus> {
  const checkedAt = new Date().toISOString();
  if (!isSupabaseReady()) {
    await hydrateSupabaseConfigFromServer(false);
  }
  const client = getSupabaseClient();

  if (isSupabaseReady() && client) {
    try {
      const { data, error } = await client.rpc('rpc_keepalive_ping');
      if (!error && data && typeof data === 'object') {
        const res = data as { server_time_jakarta?: string; active_packages?: number };
        return {
          ok: true,
          mode: 'supabase',
          server_time_jakarta: res.server_time_jakarta || '',
          detail: `Terhubung ke Cloud Supabase (${res.active_packages ?? 0} paket aktif).`,
          checked_at: checkedAt,
        };
      }
      if (error && !isMissingRpcError(error)) {
        return {
          ok: false,
          mode: 'supabase',
          server_time_jakarta: '',
          detail: formatSupabaseRpcError(error.message),
          checked_at: checkedAt,
        };
      }
      // Fallback jika skema Supabase lama belum punya rpc_keepalive_ping
      const { error: fallbackErr } = await client
        .from('coin_packages')
        .select('id')
        .eq('is_active', true)
        .limit(1);
      if (fallbackErr) {
        return {
          ok: false,
          mode: 'supabase',
          server_time_jakarta: '',
          detail: formatSupabaseRpcError(fallbackErr.message),
          checked_at: checkedAt,
        };
      }
      return {
        ok: true,
        mode: 'supabase',
        server_time_jakarta: getJakartaYmdParts().ymd,
        detail: 'Terhubung ke Cloud Supabase (tabel coin_packages aktif).',
        checked_at: checkedAt,
      };
    } catch (err) {
      return {
        ok: false,
        mode: 'supabase',
        server_time_jakarta: '',
        detail: formatSupabaseRpcError(err instanceof Error ? err.message : 'Gagal menghubungi Supabase.'),
        checked_at: checkedAt,
      };
    }
  }

  if (isCapacitorNative() && !getApiBaseUrl()) {
    return {
      ok: false,
      mode: 'unconfigured',
      server_time_jakarta: '',
      detail: 'Belum terhubung ke Supabase. Masukkan Email & Token Akun Supabase pada halaman koneksi.',
      checked_at: checkedAt,
    };
  }

  const controller = new AbortController();
  const tid = window.setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(resolveApiUrl('/api/health'), { method: 'GET', signal: controller.signal });
    const txt = await res.text().catch(() => '');
    const trimmed = txt.trim();
    if (!res.ok || trimmed.startsWith('<') || !trimmed.startsWith('{')) {
      return {
        ok: false,
        mode: 'sandbox',
        server_time_jakarta: '',
        detail: 'Endpoint /api/health tidak merespons JSON yang valid.',
        checked_at: checkedAt,
      };
    }
    const json = JSON.parse(trimmed) as { ok?: boolean; server_time_jakarta?: string; mode?: string };
    return {
      ok: Boolean(json.ok),
      mode: 'sandbox',
      server_time_jakarta: json.server_time_jakarta || '',
      detail: json.ok
        ? `Server aktif (${json.mode === 'supabase-configured' ? 'Terhubung Supabase' : 'Mode Server Express'}).`
        : 'Server melaporkan status tidak siap.',
      checked_at: checkedAt,
    };
  } catch {
    return {
      ok: false,
      mode: 'sandbox',
      server_time_jakarta: '',
      detail: 'Server tidak terjangkau. Periksa koneksi internet atau alamat server.',
      checked_at: checkedAt,
    };
  } finally {
    window.clearTimeout(tid);
  }
}

export function getLastKeepalivePingInfo(): ServerKeepaliveStatus | null {
  try {
    const raw = localStorage.getItem(LAST_PING_INFO_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ServerKeepaliveStatus;
  } catch {
    return null;
  }
}

export async function ensureDailyKeepalivePing(force = false): Promise<ServerKeepaliveStatus | null> {
  if (typeof window === 'undefined') return null;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return null;

  const { ymd: todayJakarta } = getJakartaYmdParts();
  try {
    const lastYmd = localStorage.getItem(LAST_PING_YMD_KEY);
    if (!force && lastYmd === todayJakarta) {
      return getLastKeepalivePingInfo();
    }
  } catch {
    // Abaikan jika localStorage terbatas
  }

  const result = await pingServerKeepalive();
  if (result.ok) {
    try {
      localStorage.setItem(LAST_PING_YMD_KEY, todayJakarta);
      localStorage.setItem(LAST_PING_INFO_KEY, JSON.stringify(result));
    } catch {
      // Abaikan
    }
  }
  return result;
}

export interface SupabaseProjectSummary {
  ref: string;
  name: string;
  region: string;
  status: string;
  created_at?: string;
}

export interface SupabaseSetupStatus {
  connected: boolean;
  source: 'runtime' | 'server' | 'env' | 'none';
  supabaseUrl: string;
  projectRef: string;
  projectName: string;
  email: string;
  reachable: boolean;
  schemaReady: boolean;
  server_time_jakarta?: string;
  detail: string;
}

async function fetchJsonApi<T>(
  path: string,
  options: RequestInit = {},
  timeoutMs = 18000
): Promise<T> {
  const controller = new AbortController();
  const tid = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(resolveApiUrl(path), {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
    const rawText = await res.text().catch(() => '');
    const trimmed = rawText.trim();
    if (trimmed.startsWith('<') || (!trimmed.startsWith('{') && !trimmed.startsWith('['))) {
      throw new Error(
        'Endpoint koneksi server tidak tersedia (menerima HTML). Pastikan aplikasi terhubung ke server Coin Server atau masukkan URL Supabase & Anon Key secara manual.'
      );
    }
    const parsed = trimmed ? JSON.parse(trimmed) : {};
    if (!res.ok) {
      const errObj = parsed && typeof parsed === 'object' ? (parsed as { error?: string }) : {};
      throw new Error(errObj.error || `Permintaan gagal (HTTP ${res.status}).`);
    }
    return parsed as T;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('Waktu tunggu koneksi ke server habis. Silakan coba lagi.');
    }
    throw err;
  } finally {
    window.clearTimeout(tid);
  }
}

export async function getSupabaseSetupStatus(check = true): Promise<SupabaseSetupStatus> {
  await hydrateSupabaseConfigFromServer(false);

  if (isSupabaseReady()) {
    const clientUrl = getActiveSupabaseUrl();
    const client = getSupabaseClient();
    if (check && client) {
      const ping = await pingServerKeepalive();
      let schemaReady = false;
      if (ping.ok) {
        try {
          const { error: loginErr } = await client.rpc('rpc_admin_login', {
            p_username: '',
            p_password: '',
          });
          const errMsg = loginErr?.message || '';
          schemaReady =
            !loginErr ||
            errMsg.includes('INVALID_CREDENTIALS') ||
            (!errMsg.includes('PGRST202') && !errMsg.toLowerCase().includes('could not find the function'));
        } catch {
          schemaReady = false;
        }
      }
      return {
        connected: ping.ok,
        source: 'runtime',
        supabaseUrl: clientUrl,
        projectRef: clientUrl.replace(/^https:\/\//, '').split('.')[0] || '',
        projectName: '',
        email: '',
        reachable: ping.ok,
        schemaReady: ping.ok && schemaReady,
        server_time_jakarta: ping.server_time_jakarta,
        detail: ping.ok
          ? schemaReady
            ? ping.detail
            : 'Supabase terjangkau, tetapi fungsi RPC / skema database belum lengkap.'
          : ping.detail,
      };
    }
  }

  if (isCapacitorNative() && !getApiBaseUrl()) {
    return {
      connected: false,
      source: 'none',
      supabaseUrl: '',
      projectRef: '',
      projectName: '',
      email: '',
      reachable: false,
      schemaReady: false,
      detail: 'Hubungkan proyek Supabase menggunakan Email & Token Akun pada langkah di bawah.',
    };
  }

  try {
    return await fetchJsonApi<SupabaseSetupStatus>(`/api/supabase/status?check=${check ? '1' : '0'}`);
  } catch (err) {
    return {
      connected: false,
      source: 'none',
      supabaseUrl: '',
      projectRef: '',
      projectName: '',
      email: '',
      reachable: false,
      schemaReady: false,
      detail:
        err instanceof Error
          ? err.message
          : 'Koneksi ke server dan database tidak dapat dijangkau.',
    };
  }
}

const SAFE_PROJECT_REF_REGEX = /^[a-z0-9-]+$/i;
const nativeSupabaseConnectSessions = new Map<
  string,
  { token: string; email: string; expiresAtMs: number }
>();

function pruneExpiredNativeConnectSessions(): void {
  const now = Date.now();
  for (const [sid, sess] of nativeSupabaseConnectSessions.entries()) {
    if (sess.expiresAtMs <= now) {
      nativeSupabaseConnectSessions.delete(sid);
    }
  }
}

function generateLocalSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().replace(/-/g, '') + Date.now().toString(36);
  }
  return `nat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 14)}`;
}

async function nativeHttpRequest(options: {
  url: string;
  method?: 'GET' | 'POST';
  headers?: Record<string, string>;
  data?: unknown;
  timeoutMs?: number;
}): Promise<{ status: number; data: unknown; text: string }> {
  const timeoutMs = options.timeoutMs ?? 20000;
  const res: HttpResponse = await CapacitorHttp.request({
    url: options.url,
    method: options.method || 'GET',
    headers: options.headers || {},
    data: options.data,
    connectTimeout: timeoutMs,
    readTimeout: timeoutMs,
  });

  const text =
    typeof res.data === 'string'
      ? res.data
      : res.data != null
      ? JSON.stringify(res.data)
      : '';

  let parsedData: unknown = res.data;
  if (typeof res.data === 'string') {
    const trimmed = res.data.trim();
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        parsedData = JSON.parse(trimmed);
      } catch {
        // Biarkan string apa adanya
      }
    }
  }
  return { status: res.status, data: parsedData, text };
}

async function probeSupabaseProjectDirect(
  supabaseUrl: string,
  anonKey: string
): Promise<{
  reachable: boolean;
  schemaReady: boolean;
  server_time_jakarta: string;
  detail: string;
}> {
  const headers = {
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`,
    'Content-Type': 'application/json',
  };

  try {
    const pkgRes = isCapacitorNative()
      ? await nativeHttpRequest({
          url: `${supabaseUrl}/rest/v1/coin_packages?select=id&limit=1`,
          method: 'GET',
          headers,
          timeoutMs: 12000,
        })
      : await (async () => {
          const r = await fetch(`${supabaseUrl}/rest/v1/coin_packages?select=id&limit=1`, {
            method: 'GET',
            headers,
          });
          const text = await r.text().catch(() => '');
          return { status: r.status, data: text, text };
        })();

    if (pkgRes.status === 401 || pkgRes.status === 403) {
      return {
        reachable: false,
        schemaReady: false,
        server_time_jakarta: '',
        detail: 'Anon Key Supabase tidak valid atau ditolak oleh proyek.',
      };
    }

    if (pkgRes.status >= 500) {
      return {
        reachable: false,
        schemaReady: false,
        server_time_jakarta: '',
        detail: `Proyek Supabase belum merespons (HTTP ${pkgRes.status}). Pastikan status proyek ACTIVE dan tidak sedang paused.`,
      };
    }

    const loginRes = isCapacitorNative()
      ? await nativeHttpRequest({
          url: `${supabaseUrl}/rest/v1/rpc/rpc_admin_login`,
          method: 'POST',
          headers,
          data: { p_username: '', p_password: '' },
          timeoutMs: 12000,
        })
      : await (async () => {
          const r = await fetch(`${supabaseUrl}/rest/v1/rpc/rpc_admin_login`, {
            method: 'POST',
            headers,
            body: JSON.stringify({ p_username: '', p_password: '' }),
          });
          const text = await r.text().catch(() => '');
          return { status: r.status, data: text, text };
        })();

    const pkgOk = pkgRes.status >= 200 && pkgRes.status < 300;
    const pkgLower = (pkgRes.text || '').toLowerCase();
    const pkgMissingTable =
      pkgRes.status === 404 ||
      pkgRes.text.includes('PGRST205') ||
      pkgLower.includes('relation') ||
      pkgLower.includes('does not exist') ||
      pkgLower.includes('schema cache');

    const loginTxt = loginRes.text || '';
    const schemaReady =
      pkgOk &&
      !loginTxt.includes('PGRST202') &&
      !loginTxt.includes('PGRST203') &&
      !loginTxt.toLowerCase().includes('could not find the function') &&
      !loginTxt.toLowerCase().includes('could not choose the best candidate function') &&
      (loginRes.status === 200 ||
        loginTxt.includes('INVALID_CREDENTIALS') ||
        loginRes.status === 400);

    const reachable = pkgOk || pkgMissingTable;
    const serverTimeJakarta = reachable ? getJakartaYmdParts().ymd : '';

    return {
      reachable,
      schemaReady,
      server_time_jakarta: serverTimeJakarta,
      detail: schemaReady
        ? 'Terhubung langsung ke Supabase & seluruh fungsi database siap.'
        : reachable
        ? 'Proyek Supabase aktif & terhubung, tetapi skema database (supabase/schema.sql) belum lengkap.'
        : `Koneksi gagal (HTTP ${pkgRes.status}). Periksa URL/Anon Key atau pastikan proyek tidak paused.`,
    };
  } catch (err) {
    return {
      reachable: false,
      schemaReady: false,
      server_time_jakarta: '',
      detail:
        err instanceof Error
          ? `Gagal menjangkau Supabase: ${err.message}`
          : 'Gagal menjangkau server Supabase. Periksa koneksi internet Anda.',
    };
  }
}

export async function connectSupabaseWithToken(
  email: string,
  accessToken: string
): Promise<{
  ok: boolean;
  connectSessionId: string;
  email: string;
  projects: SupabaseProjectSummary[];
}> {
  const cleanEmail = email.trim().toLowerCase();
  const rawToken = accessToken.trim();

  if (rawToken.length < 16) {
    throw new Error('Personal Access Token Supabase tidak valid (terlalu pendek).');
  }

  // Pada web/server atau APK yang memakai server backend custom, utamakan proxy server;
  // di APK Android standalone (atau jika backend tidak tersedia), langsung gunakan CapacitorHttp ke Management API Supabase.
  if (!isCapacitorNative() || getApiBaseUrl()) {
    try {
      return await fetchJsonApi('/api/supabase/connect-token', {
        method: 'POST',
        body: JSON.stringify({
          email: cleanEmail,
          accessToken: rawToken,
        }),
      });
    } catch (err) {
      if (!isCapacitorNative()) {
        throw err;
      }
    }
  }

  pruneExpiredNativeConnectSessions();
  try {
    const mgmtRes = await nativeHttpRequest({
      url: 'https://api.supabase.com/v1/projects',
      method: 'GET',
      headers: {
        Authorization: `Bearer ${rawToken}`,
        'Content-Type': 'application/json',
      },
      timeoutMs: 20000,
    });

    if (mgmtRes.status === 401 || mgmtRes.status === 403) {
      throw new Error(
        'Token Akun Supabase ditolak atau kedaluwarsa. Pastikan menyalin Personal Access Token (sbp_...) yang aktif.'
      );
    }

    if (mgmtRes.status < 200 || mgmtRes.status >= 300) {
      const errObj =
        mgmtRes.data && typeof mgmtRes.data === 'object'
          ? (mgmtRes.data as { message?: string })
          : {};
      throw new Error(
        errObj.message || `Gagal membaca daftar proyek dari Supabase (HTTP ${mgmtRes.status}).`
      );
    }

    const rawList = Array.isArray(mgmtRes.data) ? mgmtRes.data : [];
    const projects: SupabaseProjectSummary[] = rawList
      .map((item: unknown) => {
        const p = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
        return {
          ref: String(p.id || p.ref || '').trim(),
          name: String(p.name || p.id || 'Proyek Supabase').trim(),
          region: String(p.region || '-').trim(),
          status: String(p.status || 'UNKNOWN').trim(),
          created_at: p.created_at ? String(p.created_at) : undefined,
        };
      })
      .filter((p) => SAFE_PROJECT_REF_REGEX.test(p.ref));

    const connectSessionId = generateLocalSessionId();
    nativeSupabaseConnectSessions.set(connectSessionId, {
      token: rawToken,
      email: cleanEmail,
      expiresAtMs: Date.now() + 15 * 60 * 1000,
    });

    return {
      ok: true,
      connectSessionId,
      email: cleanEmail,
      projects,
    };
  } catch (err) {
    if (err instanceof Error && !err.message.startsWith('Gagal')) {
      throw err;
    }
    throw new Error(
      err instanceof Error
        ? err.message
        : 'Gagal menghubungi Supabase Management API dari Android. Periksa koneksi internet.'
    );
  }
}

export async function selectSupabaseProject(
  connectSessionId: string,
  projectRef: string,
  projectName: string,
  email = ''
): Promise<{
  ok: boolean;
  connected: boolean;
  supabaseUrl: string;
  supabaseAnonKey: string;
  projectRef: string;
  projectName: string;
  email: string;
  reachable: boolean;
  schemaReady: boolean;
  server_time_jakarta?: string;
  detail: string;
}> {
  if (!SAFE_PROJECT_REF_REGEX.test(projectRef.trim())) {
    throw new Error('Referensi proyek Supabase tidak valid.');
  }

  const nativeSess = nativeSupabaseConnectSessions.get(connectSessionId);
  if (nativeSess || (isCapacitorNative() && !getApiBaseUrl())) {
    pruneExpiredNativeConnectSessions();
    const sess = nativeSupabaseConnectSessions.get(connectSessionId);
    if (!sess || sess.expiresAtMs <= Date.now()) {
      throw new Error(
        'Sesi token Supabase sudah berakhir. Silakan tempel ulang token Supabase Anda.'
      );
    }

    const keysRes = await nativeHttpRequest({
      url: `https://api.supabase.com/v1/projects/${encodeURIComponent(projectRef)}/api-keys`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${sess.token}`,
        'Content-Type': 'application/json',
      },
      timeoutMs: 20000,
    });

    if (keysRes.status < 200 || keysRes.status >= 300) {
      throw new Error(
        `Gagal mengambil Anon Key publik proyek (${projectRef}): HTTP ${keysRes.status}.`
      );
    }

    const keysList = Array.isArray(keysRes.data)
      ? (keysRes.data as Array<{ name?: string; type?: string; api_key?: string }>)
      : [];
    const publicKeyEntry =
      keysList.find((k) => k.name === 'anon') ||
      keysList.find((k) => k.type === 'publishable');
    const anonKey = (publicKeyEntry?.api_key || '').trim();

    if (!anonKey || anonKey.length < 20) {
      throw new Error(
        'Proyek ini belum memiliki anon/publishable key aktif. Pastikan status proyek di Supabase sudah ACTIVE.'
      );
    }

    const supabaseUrl = `https://${projectRef}.supabase.co`;
    const cleanEmail = (sess.email || email || '').trim().toLowerCase();
    const cleanName = (projectName || projectRef).trim();

    setRuntimeSupabaseConfig({
      url: supabaseUrl,
      anonKey,
      projectRef,
      projectName: cleanName,
      email: cleanEmail,
    });

    const probe = await probeSupabaseProjectDirect(supabaseUrl, anonKey);
    return {
      ok: true,
      connected: probe.reachable,
      supabaseUrl,
      supabaseAnonKey: anonKey,
      projectRef,
      projectName: cleanName,
      email: cleanEmail,
      reachable: probe.reachable,
      schemaReady: probe.schemaReady,
      server_time_jakarta: probe.server_time_jakarta,
      detail: probe.detail,
    };
  }

  const res = await fetchJsonApi<{
    ok: boolean;
    connected: boolean;
    supabaseUrl: string;
    supabaseAnonKey: string;
    projectRef: string;
    projectName: string;
    email: string;
    reachable: boolean;
    schemaReady: boolean;
    server_time_jakarta?: string;
    detail: string;
  }>('/api/supabase/select-project', {
    method: 'POST',
    body: JSON.stringify({ connectSessionId, projectRef, projectName }),
  });

  if (res.supabaseUrl && res.supabaseAnonKey) {
    setRuntimeSupabaseConfig({
      url: res.supabaseUrl,
      anonKey: res.supabaseAnonKey,
      projectRef: res.projectRef,
      projectName: res.projectName,
      email: res.email || email,
    });
  }
  return res;
}

export async function initializeSupabaseSchema(
  connectSessionId: string,
  projectRef: string
): Promise<{ ok: boolean; schemaReady: boolean; detail: string }> {
  if (!SAFE_PROJECT_REF_REGEX.test(projectRef.trim())) {
    throw new Error('Referensi proyek Supabase tidak valid.');
  }

  const nativeSess = nativeSupabaseConnectSessions.get(connectSessionId);
  if (nativeSess || (isCapacitorNative() && !getApiBaseUrl())) {
    pruneExpiredNativeConnectSessions();
    const sess = nativeSupabaseConnectSessions.get(connectSessionId);
    if (!sess || sess.expiresAtMs <= Date.now()) {
      throw new Error(
        'Sesi token Supabase sudah berakhir. Tempel ulang token Supabase lalu coba lagi.'
      );
    }

    const sqlRes = await nativeHttpRequest({
      url: `https://api.supabase.com/v1/projects/${encodeURIComponent(projectRef)}/database/query`,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${sess.token}`,
        'Content-Type': 'application/json',
      },
      data: { query: supabaseSchemaSql },
      timeoutMs: 45000,
    });

    if (sqlRes.status < 200 || sqlRes.status >= 300) {
      throw new Error(
        `Gagal memasang skema SQL ke database (HTTP ${sqlRes.status}): ${sqlRes.text.slice(0, 260)}`
      );
    }

    const targetUrl = getActiveSupabaseUrl() || `https://${projectRef}.supabase.co`;
    const targetKey = getActiveSupabaseAnonKey();
    if (targetKey) {
      let probe = await probeSupabaseProjectDirect(targetUrl, targetKey);
      for (let attempt = 0; attempt < 3 && !probe.schemaReady; attempt++) {
        await new Promise((r) => setTimeout(r, 1200));
        probe = await probeSupabaseProjectDirect(targetUrl, targetKey);
      }
      return {
        ok: probe.reachable,
        schemaReady: probe.schemaReady,
        detail: probe.schemaReady
          ? 'Skema database (tabel, RLS, realtime, dan fungsi RPC) berhasil dipasang dan terhubung penuh!'
          : `Skema SQL selesai dikirim. ${probe.detail}`,
      };
    }

    return {
      ok: true,
      schemaReady: true,
      detail: 'Skema database supabase/schema.sql berhasil dijalankan pada proyek Supabase.',
    };
  }

  return fetchJsonApi(
    '/api/supabase/init-schema',
    {
      method: 'POST',
      body: JSON.stringify({ connectSessionId, projectRef }),
    },
    45000
  );
}

export async function verifySupabaseDatabaseConnection(
  manualUrl?: string,
  manualAnonKey?: string,
  projectName?: string,
  email?: string
): Promise<{
  ok: boolean;
  reachable: boolean;
  schemaReady: boolean;
  supabaseUrl: string;
  detail: string;
  server_time_jakarta?: string;
}> {
  const urlClean = (manualUrl || '').trim().replace(/\/+$/, '');
  const keyClean = (manualAnonKey || '').trim();

  if (urlClean || keyClean) {
    if (!isValidSupabaseUrl(urlClean) || !isValidSupabaseAnonKey(keyClean)) {
      throw new Error(
        'Format Supabase URL (harus https://...) atau Anon Key publik tidak valid.'
      );
    }

    // Jika APK standalone tanpa Express server, tes koneksi langsung ke PostgREST Supabase target
    if (isCapacitorNative() && !getApiBaseUrl()) {
      const probe = await probeSupabaseProjectDirect(urlClean, keyClean);
      if (probe.reachable) {
        setRuntimeSupabaseConfig({
          url: urlClean,
          anonKey: keyClean,
          projectName: projectName || '',
          email: email || '',
        });
      }
      return {
        ok: probe.reachable,
        reachable: probe.reachable,
        schemaReady: probe.schemaReady,
        supabaseUrl: urlClean,
        server_time_jakarta: probe.server_time_jakarta,
        detail: probe.detail,
      };
    }

    const res = await fetchJsonApi<{
      ok: boolean;
      reachable: boolean;
      schemaReady: boolean;
      supabaseUrl: string;
      supabaseAnonKey?: string;
      projectRef?: string;
      detail: string;
      server_time_jakarta?: string;
    }>('/api/supabase/verify-connection', {
      method: 'POST',
      body: JSON.stringify({
        supabaseUrl: urlClean,
        supabaseAnonKey: keyClean,
        projectName,
        email,
      }),
    });
    if (res.reachable) {
      setRuntimeSupabaseConfig({
        url: res.supabaseUrl || urlClean,
        anonKey: res.supabaseAnonKey || keyClean,
        projectRef: res.projectRef,
        projectName: projectName || res.projectRef || '',
        email: email || '',
      });
    }
    return res;
  }

  const client = getSupabaseClient();
  if (isSupabaseReady() && client) {
    const ping = await pingServerKeepalive();
    let schemaReady = false;
    if (ping.ok) {
      try {
        const { error: loginErr } = await client.rpc('rpc_admin_login', {
          p_username: '',
          p_password: '',
        });
        const errMsg = loginErr?.message || '';
        schemaReady =
          !loginErr ||
          errMsg.includes('INVALID_CREDENTIALS') ||
          (!errMsg.includes('PGRST202') && !errMsg.toLowerCase().includes('could not find the function'));
      } catch {
        schemaReady = false;
      }
    }
    return {
      ok: ping.ok,
      reachable: ping.ok,
      schemaReady: ping.ok && schemaReady,
      supabaseUrl: getActiveSupabaseUrl(),
      server_time_jakarta: ping.server_time_jakarta,
      detail: ping.ok
        ? schemaReady
          ? ping.detail
          : 'Koneksi Supabase berhasil, tetapi fungsi database RPC belum lengkap.'
        : ping.detail,
    };
  }

  return fetchJsonApi('/api/supabase/verify-connection', {
    method: 'POST',
    body: JSON.stringify({}),
  });
}

export async function disconnectSupabaseConnection(connectSessionId?: string): Promise<void> {
  if (connectSessionId) {
    nativeSupabaseConnectSessions.delete(connectSessionId);
  } else {
    nativeSupabaseConnectSessions.clear();
  }
  clearRuntimeSupabaseConfig();
  if (isCapacitorNative() && !getApiBaseUrl()) return;
  try {
    await fetchJsonApi('/api/supabase/disconnect', {
      method: 'POST',
      body: JSON.stringify({ connectSessionId: connectSessionId || '' }),
    });
  } catch {
    // Abaikan jika server sedang restart
  }
}

export async function fetchActivePackages(forceRefresh = false): Promise<CoinPackage[]> {
  if (!forceRefresh) {
    const cached = readLocalCache<CoinPackage[]>(PACKAGES_CACHE_KEY);
    if (cached && cached.length > 0) {
      return cached;
    }
  }

  if (!isSupabaseReady()) {
    await hydrateSupabaseConfigFromServer(false);
  }
  const client = getSupabaseClient();

  let pkgs: CoinPackage[];
  if (isSupabaseReady() && client) {
    try {
      const { data, error } = await client
        .from('coin_packages')
        .select(
          'id, name, package_type, coin_amount, duration_months, price_idr, service_fee_percent, tax_percent, discount_percent, promo_active, promo_poster_url, promo_interval_minutes, description, qr_code_url, is_active, sort_order'
        )
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      if (error) {
        const formatted = formatSupabaseRpcError(error.message);
        if (isDatabaseConnectionError(formatted)) {
          notifyDatabaseDisconnected(formatted);
        }
        throw new Error(formatted);
      }
      pkgs = (data || []) as CoinPackage[];
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : 'Gagal memuat paket dari Supabase.';
      const formatted = formatSupabaseRpcError(rawMsg);
      if (isDatabaseConnectionError(formatted)) {
        notifyDatabaseDisconnected(formatted);
      }
      throw new Error(formatted);
    }
  } else {
    pkgs = await callRpc<CoinPackage[]>('rpc_public_get_packages');
  }

  const list = Array.isArray(pkgs) ? pkgs : [];
  writeLocalCache(PACKAGES_CACHE_KEY, list, PACKAGES_CACHE_TTL_MS);
  writeClientCloudSnapshot({ packages: list, synced_at: new Date().toISOString() });
  return list;
}

const CLIENT_DEVICE_ID_STORAGE_KEY = 'cs_client_device_id_v1';

export function getOrCreateClientDeviceId(): string {
  if (typeof window === 'undefined') return 'DEV-SERVER-SSR';
  const candidates: Array<string | null> = [];
  try {
    candidates.push(localStorage.getItem(CLIENT_DEVICE_ID_STORAGE_KEY));
  } catch {
    // Abaikan
  }
  try {
    if (typeof document !== 'undefined') {
      const m = document.cookie
        .split('; ')
        .find((r) => r.startsWith(`${CLIENT_DEVICE_ID_STORAGE_KEY}=`));
      if (m) candidates.push(decodeURIComponent(m.split('=').slice(1).join('=')));
    }
  } catch {
    // Abaikan
  }
  for (const c of candidates) {
    const clean = (c || '').trim().slice(0, 120);
    if (clean) {
      try {
        localStorage.setItem(CLIENT_DEVICE_ID_STORAGE_KEY, clean);
      } catch {
        // Abaikan
      }
      return clean;
    }
  }

  const generated =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? `DEV-${crypto.randomUUID()}`
      : `DEV-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}${Math.random().toString(36).slice(2, 8)}`;

  try {
    localStorage.setItem(CLIENT_DEVICE_ID_STORAGE_KEY, generated);
  } catch {
    // Abaikan
  }
  try {
    if (typeof document !== 'undefined') {
      document.cookie = `${CLIENT_DEVICE_ID_STORAGE_KEY}=${encodeURIComponent(generated)}; path=/; max-age=315360000; SameSite=Lax`;
    }
  } catch {
    // Abaikan
  }
  return generated;
}

export async function getClientStatus(
  noWa: string,
  overrideSignature?: string
): Promise<ClientStatusResponse> {
  const baseParams = {
    p_no_wa: noWa,
    p_app_signature: overrideSignature ?? APP_SIGNATURE,
  };
  let raw: Partial<ClientStatusResponse> | null;
  try {
    raw = await callRpc<Partial<ClientStatusResponse> | null>('rpc_client_get_status', {
      ...baseParams,
      p_device_id: getOrCreateClientDeviceId(),
    });
  } catch (err) {
    if (!isMissingRpcError(err)) throw err;
    raw = await callRpc<Partial<ClientStatusResponse> | null>('rpc_client_get_status', baseParams);
  }

  if (!raw || !raw.client) {
    throw new Error('Respons status akun dari server tidak lengkap. Coba muat ulang.');
  }

  const res: ClientStatusResponse = {
    client: raw.client,
    payment_info: raw.payment_info || {
      admin_wa: '081234567890',
      bank_name: '-',
      bank_account_no: '-',
      bank_account_name: '-',
      qr_code_url: '',
      default_free_coins: 300,
      default_cadangan_coins: 100,
    },
    recent_orders: Array.isArray(raw.recent_orders) ? raw.recent_orders : [],
    server_time_jakarta: raw.server_time_jakarta || '',
    maintenance_mode: Boolean(raw.maintenance_mode ?? raw.client.maintenance_mode),
  };

  const prevSnapshot = readClientCloudSnapshot();
  const nextVersion = res.payment_info?.config_updated_at || '';
  if (nextVersion && prevSnapshot?.config_updated_at && nextVersion !== prevSnapshot.config_updated_at) {
    invalidatePackagesCache();
  }

  writeClientCloudSnapshot({
    payment_info: res.payment_info,
    maintenance_mode: Boolean(res.maintenance_mode ?? res.client?.maintenance_mode),
    config_updated_at: nextVersion || prevSnapshot?.config_updated_at || '',
    synced_at: new Date().toISOString(),
  });

  return res;
}

export async function consumeClientCoins(
  noWa: string,
  actionType: ActionType,
  refCode = '',
  overrideSignature?: string
): Promise<Record<string, unknown>> {
  const baseParams = {
    p_no_wa: noWa,
    p_action_type: actionType,
    p_ref_code: refCode,
    p_app_signature: overrideSignature ?? APP_SIGNATURE,
  };
  try {
    return await callRpc('rpc_client_consume_coins', {
      ...baseParams,
      p_device_id: getOrCreateClientDeviceId(),
    });
  } catch (err) {
    if (!isMissingRpcError(err)) throw err;
    return callRpc('rpc_client_consume_coins', baseParams);
  }
}

export async function createClientOrder(
  noWa: string,
  packageId: string,
  overrideSignature?: string
): Promise<{ order: CoinOrder; payment_info: ClientStatusResponse['payment_info'] }> {
  const baseParams = {
    p_no_wa: noWa,
    p_package_id: packageId,
    p_app_signature: overrideSignature ?? APP_SIGNATURE,
  };
  let res: { order: CoinOrder; payment_info: ClientStatusResponse['payment_info'] };
  try {
    res = await callRpc<{ order: CoinOrder; payment_info: ClientStatusResponse['payment_info'] }>(
      'rpc_client_create_order',
      {
        ...baseParams,
        p_device_id: getOrCreateClientDeviceId(),
      }
    );
  } catch (err) {
    if (!isMissingRpcError(err)) throw err;
    res = await callRpc<{ order: CoinOrder; payment_info: ClientStatusResponse['payment_info'] }>(
      'rpc_client_create_order',
      baseParams
    );
  }
  if (res?.order) {
    broadcastAdminNewOrder({
      order_id: res.order.id,
      order_code: res.order.order_code,
      package_name: res.order.package_name,
      amount_idr: res.order.amount_idr,
      created_at: res.order.created_at,
    });
  }
  return res;
}

export async function getClientLogs(
  noWa: string,
  limit = 20,
  offset = 0,
  overrideSignature?: string
): Promise<CoinLog[]> {
  const baseParams = {
    p_no_wa: noWa,
    p_limit: limit,
    p_offset: offset,
    p_app_signature: overrideSignature ?? APP_SIGNATURE,
  };
  let rows: CoinLog[] | null;
  try {
    rows = await callRpc<CoinLog[] | null>('rpc_client_get_logs', {
      ...baseParams,
      p_device_id: getOrCreateClientDeviceId(),
    });
  } catch (err) {
    if (!isMissingRpcError(err)) throw err;
    rows = await callRpc<CoinLog[] | null>('rpc_client_get_logs', baseParams);
  }
  return Array.isArray(rows) ? rows : [];
}

export async function adminLogin(username: string, password: string): Promise<AdminSession> {
  const session = await callRpc<Partial<AdminSession> | null>('rpc_admin_login', {
    p_username: username,
    p_password: password,
  });
  if (!session || typeof session.token !== 'string' || session.token.length < 16) {
    throw new Error(
      'Respons login server tidak valid. Pastikan koneksi ke server backend atau Supabase aktif.'
    );
  }
  return {
    token: session.token,
    username: typeof session.username === 'string' && session.username ? session.username : username,
    expires_at: typeof session.expires_at === 'string' ? session.expires_at : '',
  };
}

const DEFAULT_SERVER_SETTINGS: AdminOverviewResponse['settings'] = {
  server_code: 'SRV-CSH-2026-MAIN',
  admin_wa: '081234567890',
  bank_name: 'BCA',
  bank_account_no: '-',
  bank_account_name: 'Mahika Tech',
  qr_code_url: '',
  default_free_coins: 300,
  default_cadangan_coins: 100,
  maintenance_mode: false,
  block_unauthorized_client: false,
  client_app_signature: APP_SIGNATURE,
};

export async function adminGetOverview(token: string): Promise<AdminOverviewResponse> {
  const raw = await callRpc<Partial<AdminOverviewResponse> | null>(
    'rpc_admin_get_overview',
    {},
    token
  );
  return {
    pending_count: Number(raw?.pending_count || 0),
    total_server_purchase_units: Number(raw?.total_server_purchase_units || 0),
    settings: {
      ...DEFAULT_SERVER_SETTINGS,
      ...(raw?.settings || {}),
    },
    packages: Array.isArray(raw?.packages) ? raw.packages : [],
    clients: Array.isArray(raw?.clients) ? raw.clients : [],
  };
}

function getJakartaYmdParts(dateInput: Date | string = new Date()): { ymd: string; ym: string } {
  const dateObj = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const safeDate = Number.isNaN(dateObj.getTime()) ? new Date() : dateObj;
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(safeDate);
    const year = parts.find((p) => p.type === 'year')?.value;
    const month = parts.find((p) => p.type === 'month')?.value;
    const day = parts.find((p) => p.type === 'day')?.value;
    if (year && month && day) {
      return { ymd: `${year}-${month}-${day}`, ym: `${year}-${month}` };
    }
  } catch {
    // Fallback manual WIB (UTC+7) jika Intl timezone tidak tersedia
  }
  const wib = new Date(safeDate.getTime() + 7 * 60 * 60 * 1000);
  const ymd = wib.toISOString().slice(0, 10);
  return { ymd, ym: ymd.slice(0, 7) };
}

function buildOrderChartBuckets(orders: CoinOrder[]): {
  weekly_orders: OrderChartBucket[];
  monthly_orders: OrderChartBucket[];
} {
  const safeOrders = Array.isArray(orders) ? orders : [];
  const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const { ymd: todayJakarta } = getJakartaYmdParts();
  const [ty, tm, td] = todayJakarta.split('-').map(Number);
  const todayUtcDate = new Date(Date.UTC(ty || 2026, (tm || 1) - 1, td || 1));
  const dow = todayUtcDate.getUTCDay();
  const diffToMonday = dow === 0 ? 6 : dow - 1;
  const curWeekStart = new Date(todayUtcDate.getTime() - diffToMonday * 86400000);

  const fmtDdMon = (d: Date) =>
    `${String(d.getUTCDate()).padStart(2, '0')} ${MONTH_NAMES[d.getUTCMonth()]}`;

  const weekly_orders: OrderChartBucket[] = [];
  for (let i = 7; i >= 0; i--) {
    const wStart = new Date(curWeekStart.getTime() - i * 7 * 86400000);
    const wEnd = new Date(wStart.getTime() + 6 * 86400000);
    const wStartStr = wStart.toISOString().slice(0, 10);
    const wEndExclStr = new Date(wStart.getTime() + 7 * 86400000).toISOString().slice(0, 10);

    const matching = safeOrders.filter((o) => {
      const ordYmd = getJakartaYmdParts(o?.created_at || new Date()).ymd;
      return ordYmd >= wStartStr && ordYmd < wEndExclStr;
    });

    weekly_orders.push({
      key: wStartStr,
      label: fmtDdMon(wStart),
      range_label: `${fmtDdMon(wStart)} - ${fmtDdMon(wEnd)}`,
      total: matching.length,
      approved: matching.filter((o) => o.status === 'APPROVED').length,
      pending: matching.filter((o) => o.status === 'PENDING').length,
      other: matching.filter((o) => o.status === 'REJECTED' || o.status === 'EXPIRED').length,
      revenue_idr: matching
        .filter((o) => o.status === 'APPROVED')
        .reduce((acc, o) => acc + (Number(o.amount_idr) || 0), 0),
    });
  }

  const monthly_orders: OrderChartBucket[] = [];
  for (let i = 5; i >= 0; i--) {
    const mDate = new Date(Date.UTC(ty || 2026, (tm || 1) - 1 - i, 1));
    const mKey = `${mDate.getUTCFullYear()}-${String(mDate.getUTCMonth() + 1).padStart(2, '0')}`;
    const matching = safeOrders.filter(
      (o) => getJakartaYmdParts(o?.created_at || new Date()).ym === mKey
    );
    const shortYear = String(mDate.getUTCFullYear()).slice(-2);
    monthly_orders.push({
      key: mKey,
      label: `${MONTH_NAMES[mDate.getUTCMonth()]} ${shortYear}`,
      range_label: `${MONTH_NAMES[mDate.getUTCMonth()]} ${mDate.getUTCFullYear()}`,
      total: matching.length,
      approved: matching.filter((o) => o.status === 'APPROVED').length,
      pending: matching.filter((o) => o.status === 'PENDING').length,
      other: matching.filter((o) => o.status === 'REJECTED' || o.status === 'EXPIRED').length,
      revenue_idr: matching
        .filter((o) => o.status === 'APPROVED')
        .reduce((acc, o) => acc + (Number(o.amount_idr) || 0), 0),
    });
  }

  return { weekly_orders, monthly_orders };
}

function normalizeDashboardResponse(raw: unknown): AdminDashboardResponse {
  const obj = raw && typeof raw === 'object' ? (raw as Partial<AdminDashboardResponse>) : {};
  const clients = Array.isArray(obj.clients) ? obj.clients : [];
  const recentOrders = Array.isArray(obj.recent_orders) ? obj.recent_orders : [];
  const fallbackBuckets = buildOrderChartBuckets(recentOrders);

  const weeklyOrders =
    Array.isArray(obj.weekly_orders) && obj.weekly_orders.length > 0
      ? obj.weekly_orders
      : fallbackBuckets.weekly_orders;
  const monthlyOrders =
    Array.isArray(obj.monthly_orders) && obj.monthly_orders.length > 0
      ? obj.monthly_orders
      : fallbackBuckets.monthly_orders;

  const rawStats =
    obj.stats && typeof obj.stats === 'object' ? obj.stats : ({} as Partial<AdminDashboardResponse['stats']>);
  const approvedOrders = recentOrders.filter((o) => o.status === 'APPROVED');

  return {
    stats: {
      total_customers: Number(rawStats.total_customers ?? clients.length ?? 0),
      active_customers: Number(
        rawStats.active_customers ??
          clients.filter((c) => !c.is_blocked && !c.stop_next_day).length ??
          0
      ),
      active_unlimited: Number(rawStats.active_unlimited ?? 0),
      low_coin_count: Number(rawStats.low_coin_count ?? 0),
      blocked_or_stopped_count: Number(rawStats.blocked_or_stopped_count ?? 0),
      pending_orders_count: Number(
        rawStats.pending_orders_count ??
          recentOrders.filter((o) => o.status === 'PENDING').length ??
          0
      ),
      approved_orders_count: Number(rawStats.approved_orders_count ?? approvedOrders.length ?? 0),
      approved_revenue_idr: Number(
        rawStats.approved_revenue_idr ??
          approvedOrders.reduce((acc, o) => acc + (Number(o.amount_idr) || 0), 0)
      ),
      total_server_units: Number(rawStats.total_server_units ?? 0),
    },
    weekly_orders: weeklyOrders,
    monthly_orders: monthlyOrders,
    clients,
    recent_orders: recentOrders,
  };
}

async function buildDashboardFromLegacyRpcs(token: string): Promise<AdminDashboardResponse> {
  // Optimasi egress: tarik maks 1 batch (30 client terbaru & 50 order terbaru) dalam paralel
  const [custRes, ordRes] = await Promise.all([
    adminGetCustomers(token, '', 'ALL', 30, 0),
    adminGetOrders(token, 'ALL', 50, 0),
  ]);

  const allClients = Array.isArray(custRes?.customers) ? custRes.customers : [];
  const custStats = custRes?.stats;
  const allOrders = Array.isArray(ordRes?.orders) ? ordRes.orders : [];
  const pendingCount = Number(ordRes?.pending_count || 0);

  const nowMs = Date.now();
  const blockedOrStoppedCount = allClients.filter((c) => c.is_blocked || c.stop_next_day).length;
  const activeCustomersCount = Math.max(
    0,
    (custStats?.total_customers ?? allClients.length) - blockedOrStoppedCount
  );
  const activeUnlimitedCount =
    custStats?.active_unlimited ??
    allClients.filter((c) => c.unlimited_until && new Date(c.unlimited_until).getTime() > nowMs)
      .length;
  const lowCoinCount =
    custStats?.low_coin_count ??
    allClients.filter((c) => {
      const isUnl = c.unlimited_until && new Date(c.unlimited_until).getTime() > nowMs;
      return !isUnl && c.coin_free + c.coin_reguler + c.coin_cadangan <= 15;
    }).length;

  const approvedOrders = allOrders.filter((o) => o.status === 'APPROVED');
  const approvedRevenueIdr = approvedOrders.reduce(
    (acc, o) => acc + (Number(o.amount_idr) || 0),
    0
  );
  const { weekly_orders, monthly_orders } = buildOrderChartBuckets(allOrders);

  return {
    stats: {
      total_customers: custStats?.total_customers ?? allClients.length,
      active_customers: activeCustomersCount,
      active_unlimited: activeUnlimitedCount,
      low_coin_count: lowCoinCount,
      blocked_or_stopped_count: blockedOrStoppedCount,
      pending_orders_count: pendingCount,
      approved_orders_count: approvedOrders.length,
      approved_revenue_idr: approvedRevenueIdr,
      total_server_units:
        custStats?.total_server_units ??
        allClients.reduce((acc, c) => acc + (c.server_purchase_units || 0), 0),
    },
    weekly_orders,
    monthly_orders,
    clients: allClients,
    recent_orders: allOrders,
  };
}

function isMissingRpcError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : '';
  const lower = msg.toLowerCase();
  return (
    msg.includes('schema cache') ||
    lower.includes('could not find the function') ||
    lower.includes('could not choose the best candidate function') ||
    msg.includes('PGRST202') ||
    msg.includes('PGRST203') ||
    msg.includes('SCHEMA_NOT_READY') ||
    msg.includes('42883') ||
    msg.includes('RPC tidak dikenal')
  );
}

export async function adminGetDashboard(
  token: string,
  forceRefresh = false
): Promise<AdminDashboardResponse> {
  if (!forceRefresh) {
    const cached = readDashboardCache();
    if (cached && cached.stats && Array.isArray(cached.weekly_orders) && Array.isArray(cached.monthly_orders)) {
      return normalizeDashboardResponse(cached);
    }
  }

  let rawResult: unknown;
  try {
    rawResult = await callRpc<AdminDashboardResponse>(
      'rpc_admin_get_dashboard',
      { p_include_lists: false },
      token
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (msg.includes('UNAUTHORIZED_ADMIN_SESSION')) throw err;
    if (isMissingRpcError(err)) {
      try {
        rawResult = await callRpc<AdminDashboardResponse>('rpc_admin_get_dashboard', {}, token);
      } catch (err2) {
        const msg2 = err2 instanceof Error ? err2.message : '';
        if (msg2.includes('UNAUTHORIZED_ADMIN_SESSION')) throw err2;
        rawResult = await buildDashboardFromLegacyRpcs(token);
      }
    } else {
      rawResult = await buildDashboardFromLegacyRpcs(token);
    }
  }

  const normalized = normalizeDashboardResponse(rawResult);
  writeDashboardCache(normalized);
  return normalized;
}

export async function adminGetDashboardMetricItems(
  token: string,
  metric: DashboardMetricKey,
  preloadedClients: AdminClientRow[] = [],
  preloadedOrders: CoinOrder[] = []
): Promise<{ clients: AdminClientRow[]; orders: CoinOrder[] }> {
  if (metric === 'pending_orders' || metric === 'approved_orders') {
    if (preloadedOrders.length > 0) {
      return { clients: [], orders: preloadedOrders };
    }
    const status: OrderStatus = metric === 'pending_orders' ? 'PENDING' : 'APPROVED';
    const res = await adminGetOrders(token, status, 30, 0);
    return { clients: [], orders: Array.isArray(res?.orders) ? res.orders : [] };
  }

  if (preloadedClients.length > 0) {
    return { clients: preloadedClients, orders: [] };
  }

  let filter: CustomerFilterType = 'ALL';
  if (metric === 'active_customers') filter = 'ACTIVE';
  else if (metric === 'active_unlimited') filter = 'UNLIMITED';
  else if (metric === 'low_coin') filter = 'LOW_COIN';

  const res = await adminGetCustomers(token, '', filter, 30, 0);
  return { clients: Array.isArray(res?.customers) ? res.customers : [], orders: [] };
}

export async function adminGetOrders(
  token: string,
  status: OrderStatus | 'ALL' = 'ALL',
  limit = 20,
  offset = 0
): Promise<{ pending_count: number; orders: CoinOrder[] }> {
  const raw = await callRpc<{ pending_count?: number; orders?: CoinOrder[] } | null>(
    'rpc_admin_get_orders',
    {
      p_status: status,
      p_limit: limit,
      p_offset: offset,
    },
    token
  );
  return {
    pending_count: Number(raw?.pending_count || 0),
    orders: Array.isArray(raw?.orders) ? raw.orders : [],
  };
}

export async function adminApproveOrder(
  token: string,
  orderId: string
): Promise<AdminApproveOrderResult> {
  invalidateDashboardCache();
  const res = await callRpc<AdminApproveOrderResult>(
    'rpc_admin_approve_order',
    { p_order_id: orderId },
    token
  );
  broadcastClientCloudSync('order-approved', {
    event: 'ORDER_APPROVED',
    no_wa: res.no_wa,
    order_code: res.order_code,
    package_name: res.package_name,
    package_type: res.package_type,
    coin_amount: res.coin_amount,
    duration_months: res.duration_months,
    settled_cadangan: res.settled_cadangan,
    total_coins: res.total_coins,
  });
  return res;
}

export async function adminRejectOrder(
  token: string,
  orderId: string,
  notes = ''
): Promise<{ success: boolean }> {
  invalidateDashboardCache();
  return callRpc('rpc_admin_reject_order', { p_order_id: orderId, p_notes: notes }, token);
}

export async function adminExpireStaleOrders(
  token: string
): Promise<{ success: boolean; expired_count: number }> {
  invalidateDashboardCache();
  return callRpc('rpc_admin_expire_stale_orders', {}, token);
}

export async function adminToggleKillSwitch(
  token: string,
  maintenanceMode: boolean,
  blockUnauthorizedClient: boolean
): Promise<{ success: boolean; maintenance_mode: boolean; block_unauthorized_client: boolean }> {
  const res = await callRpc<{
    success: boolean;
    maintenance_mode: boolean;
    block_unauthorized_client: boolean;
  }>(
    'rpc_admin_toggle_kill_switch',
    {
      p_maintenance_mode: maintenanceMode,
      p_block_unauthorized_client: blockUnauthorizedClient,
    },
    token
  );
  writeClientCloudSnapshot({
    maintenance_mode: res.maintenance_mode,
    synced_at: new Date().toISOString(),
  });
  broadcastClientCloudSync('kill-switch-updated');
  return res;
}

export async function adminSetClientAccess(
  token: string,
  noWa: string,
  isBlocked: boolean,
  reason = ''
): Promise<{ success: boolean; no_wa: string; is_blocked: boolean }> {
  invalidateDashboardCache();
  const res = await callRpc<{ success: boolean; no_wa: string; is_blocked: boolean }>(
    'rpc_admin_set_client_access',
    {
      p_no_wa: noWa,
      p_is_blocked: isBlocked,
      p_block_reason: reason,
    },
    token
  );
  broadcastClientCloudSync('client-access-updated', {
    event: 'BALANCE_UPDATED',
    no_wa: res.no_wa || noWa,
  });
  return res;
}

export async function adminUpdateSettings(
  token: string,
  settings: {
    server_code?: string;
    admin_wa: string;
    bank_name: string;
    bank_account_no: string;
    bank_account_name: string;
    qr_code_url: string;
    default_free_coins: number;
    default_cadangan_coins: number;
    maintenance_mode: boolean;
    block_unauthorized_client: boolean;
    client_app_signature: string;
  }
): Promise<{ success: boolean; synced_at?: string }> {
  invalidatePackagesCache();
  const baseParams = {
    p_admin_wa: settings.admin_wa,
    p_bank_name: settings.bank_name,
    p_bank_account_no: settings.bank_account_no,
    p_bank_account_name: settings.bank_account_name,
    p_qr_code_url: settings.qr_code_url,
    p_default_free_coins: settings.default_free_coins,
    p_default_cadangan_coins: settings.default_cadangan_coins,
    p_maintenance_mode: settings.maintenance_mode,
    p_block_unauthorized_client: settings.block_unauthorized_client,
    p_client_app_signature: settings.client_app_signature,
  };

  let res: { success: boolean; synced_at?: string };
  try {
    res = await callRpc<{ success: boolean; synced_at?: string }>(
      'rpc_admin_update_settings',
      {
        ...baseParams,
        p_server_code: settings.server_code || 'SRV-CSH-2026-MAIN',
      },
      token
    );
  } catch (err) {
    if (!isMissingRpcError(err)) throw err;
    // Fallback otomatis untuk skema Supabase versi sebelumnya (11 parameter tanpa p_server_code)
    res = await callRpc<{ success: boolean; synced_at?: string }>(
      'rpc_admin_update_settings',
      baseParams,
      token
    );
  }

  const syncedAt = res.synced_at || new Date().toISOString();
  writeClientCloudSnapshot({
    payment_info: {
      admin_wa: settings.admin_wa,
      bank_name: settings.bank_name,
      bank_account_no: settings.bank_account_no,
      bank_account_name: settings.bank_account_name,
      qr_code_url: settings.qr_code_url,
      default_free_coins: settings.default_free_coins,
      default_cadangan_coins: settings.default_cadangan_coins,
      config_updated_at: syncedAt,
    },
    maintenance_mode: settings.maintenance_mode,
    config_updated_at: syncedAt,
    synced_at: syncedAt,
  });
  broadcastClientCloudSync('payment-settings-updated');
  return res;
}

export async function adminManagePackage(
  token: string,
  pkg: CoinPackage
): Promise<{ success: boolean; id: string; synced_at?: string }> {
  invalidatePackagesCache();
  const baseLegacyParams = {
    p_id: pkg.id,
    p_name: pkg.name,
    p_package_type: pkg.package_type,
    p_coin_amount: pkg.coin_amount,
    p_duration_months: pkg.duration_months,
    p_price_idr: pkg.price_idr,
    p_description: pkg.description,
    p_qr_code_url: pkg.qr_code_url || '',
    p_is_active: pkg.is_active,
    p_sort_order: pkg.sort_order,
  };
  const v16Params = {
    ...baseLegacyParams,
    p_service_fee_percent: Math.min(Math.max(Number(pkg.service_fee_percent) || 0, 0), 100),
    p_tax_percent: Math.min(Math.max(Number(pkg.tax_percent) || 0, 0), 100),
    p_discount_percent: Math.min(Math.max(Number(pkg.discount_percent) || 0, 0), 100),
    p_promo_active: Boolean(pkg.promo_active),
    p_promo_poster_url: pkg.promo_poster_url || '',
  };

  let res: { success: boolean; id: string; synced_at?: string };
  try {
    res = await callRpc<{ success: boolean; id: string; synced_at?: string }>(
      'rpc_admin_manage_package',
      {
        ...v16Params,
        p_promo_interval_minutes: Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0),
      },
      token
    );
  } catch (err) {
    if (!isMissingRpcError(err)) throw err;
    try {
      res = await callRpc<{ success: boolean; id: string; synced_at?: string }>(
        'rpc_admin_manage_package',
        v16Params,
        token
      );
    } catch (err2) {
      if (!isMissingRpcError(err2)) throw err2;
      res = await callRpc<{ success: boolean; id: string; synced_at?: string }>(
        'rpc_admin_manage_package',
        baseLegacyParams,
        token
      );
    }
  }
  // Langsung sinkronkan daftar paket terbaru ke cloud snapshot client
  try {
    const latestPackages = await fetchActivePackages(true);
    writeClientCloudSnapshot({
      packages: latestPackages,
      config_updated_at: res.synced_at || new Date().toISOString(),
      synced_at: new Date().toISOString(),
    });
  } catch {
    // Abaikan jika fetch background gagal; snapshot akan diperbarui saat client membuka menu
  }
  broadcastClientCloudSync('packages-updated');
  return res;
}

export async function adminChangeCredentials(
  token: string,
  oldPassword: string,
  newUsername: string,
  newPassword: string
): Promise<{ success: boolean; username: string }> {
  return callRpc(
    'rpc_admin_change_credentials',
    {
      p_old_password: oldPassword,
      p_new_username: newUsername,
      p_new_password: newPassword,
    },
    token
  );
}

export async function adminToggleClientBlock(
  token: string,
  noWa: string,
  isBlocked: boolean,
  reason = ''
): Promise<{ success: boolean; no_wa: string; is_blocked: boolean }> {
  invalidateDashboardCache();
  const res = await callRpc<{ success: boolean; no_wa: string; is_blocked: boolean }>(
    'rpc_admin_toggle_client_block',
    {
      p_no_wa: noWa,
      p_is_blocked: isBlocked,
      p_block_reason: reason,
    },
    token
  );
  broadcastClientCloudSync('client-access-updated', {
    event: 'BALANCE_UPDATED',
    no_wa: res.no_wa || noWa,
  });
  return res;
}

export async function adminResetClientDevice(
  token: string,
  noWa: string
): Promise<{ success: boolean; no_wa: string }> {
  invalidateDashboardCache();
  try {
    const res = await callRpc<{ success: boolean; no_wa: string }>(
      'rpc_admin_reset_client_device',
      { p_no_wa: noWa },
      token
    );
    broadcastClientCloudSync('client-device-reset', {
      event: 'BALANCE_UPDATED',
      no_wa: res.no_wa || noWa,
    });
    return res;
  } catch (err) {
    if (isMissingRpcError(err)) {
      throw new Error(
        'SCHEMA_NOT_READY: Fungsi Reset Perangkat belum terpasang di Supabase. Jalankan ulang supabase/schema.sql di SQL Editor Supabase.'
      );
    }
    throw err;
  }
}

export async function adminGetCustomers(
  token: string,
  search = '',
  filter: CustomerFilterType = 'ALL',
  limit = 20,
  offset = 0
): Promise<AdminCustomersResponse> {
  const raw = await callRpc<Partial<AdminCustomersResponse> | null>(
    'rpc_admin_get_customers',
    {
      p_search: search,
      p_filter: filter,
      p_limit: limit,
      p_offset: offset,
    },
    token
  );
  const customers = Array.isArray(raw?.customers) ? raw.customers : [];
  return {
    stats: raw?.stats || {
      total_customers: customers.length,
      active_unlimited: 0,
      low_coin_count: 0,
      blocked_count: 0,
      total_server_units: 0,
    },
    customers,
  };
}

export async function adminUpsertCustomer(
  token: string,
  noWa: string,
  customerName: string,
  customerNotes: string
): Promise<{ success: boolean; no_wa: string }> {
  invalidateDashboardCache();
  return callRpc(
    'rpc_admin_upsert_customer',
    {
      p_no_wa: noWa,
      p_customer_name: customerName,
      p_customer_notes: customerNotes,
    },
    token
  );
}

export async function adminDeleteCustomer(
  token: string,
  noWa: string
): Promise<{ success: boolean; no_wa: string }> {
  invalidateDashboardCache();
  const res = await callRpc<{ success: boolean; no_wa: string }>(
    'rpc_admin_delete_customer',
    {
      p_no_wa: noWa,
    },
    token
  );
  broadcastClientCloudSync('customer-deleted', {
    event: 'BALANCE_UPDATED',
    no_wa: res.no_wa || noWa,
  });
  return res;
}

export async function adminPruneInactiveCustomers(
  token: string,
  inactiveDays = 30
): Promise<{
  success: boolean;
  deleted_count: number;
  deleted_was: string[];
  inactive_days: number;
}> {
  invalidateDashboardCache();
  const res = await callRpc<{
    success?: boolean;
    deleted_count?: number;
    deleted_was?: string[];
    inactive_days?: number;
  }>(
    'rpc_admin_prune_inactive_customers',
    {
      p_inactive_days: inactiveDays,
    },
    token
  );
  const deletedCount = Number(res?.deleted_count || 0);
  if (deletedCount > 0) {
    broadcastClientCloudSync('customers-pruned', {
      event: 'BALANCE_UPDATED',
    });
  }
  return {
    success: Boolean(res?.success ?? true),
    deleted_count: deletedCount,
    deleted_was: Array.isArray(res?.deleted_was) ? res.deleted_was : [],
    inactive_days: Number(res?.inactive_days || inactiveDays),
  };
}

export async function adminAdjustCustomerCoins(
  token: string,
  noWa: string,
  bucket: 'FREE' | 'REGULER' | 'CADANGAN',
  delta: number,
  reason = ''
): Promise<{ success: boolean; total_coins: number }> {
  invalidateDashboardCache();
  const res = await callRpc<{ success: boolean; total_coins: number }>(
    'rpc_admin_adjust_customer_coins',
    {
      p_no_wa: noWa,
      p_bucket: bucket,
      p_delta: delta,
      p_reason: reason,
    },
    token
  );
  broadcastClientCloudSync('coins-adjusted', {
    event: 'BALANCE_UPDATED',
    no_wa: noWa,
    total_coins: res.total_coins,
  });
  return res;
}

export async function adminSetCustomerUnlimited(
  token: string,
  noWa: string,
  months: number,
  clear = false
): Promise<{ success: boolean; unlimited_until: string | null }> {
  invalidateDashboardCache();
  const res = await callRpc<{ success: boolean; unlimited_until: string | null }>(
    'rpc_admin_set_customer_unlimited',
    {
      p_no_wa: noWa,
      p_months: months,
      p_clear: clear,
    },
    token
  );
  broadcastClientCloudSync('unlimited-updated', {
    event: 'BALANCE_UPDATED',
    no_wa: noWa,
  });
  return res;
}

export async function adminGetCustomerDetail(
  token: string,
  noWa: string
): Promise<AdminCustomerDetailResponse> {
  const raw = await callRpc<Partial<AdminCustomerDetailResponse> | null>(
    'rpc_admin_get_customer_detail',
    { p_no_wa: noWa },
    token
  );
  if (!raw || !raw.customer) {
    throw new Error('Data detail pelanggan tidak ditemukan.');
  }
  return {
    customer: raw.customer,
    orders: Array.isArray(raw.orders) ? raw.orders : [],
    logs: Array.isArray(raw.logs) ? raw.logs : [],
  };
}

async function loadImageSourceForCanvas(
  file: File
): Promise<{ source: CanvasImageSource; width: number; height: number; cleanup: () => void }> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => {
          try {
            bitmap.close();
          } catch {
            // Abaikan
          }
        },
      };
    } catch {
      // Lanjut fallback ke <img> + ObjectURL (untuk WebView Android tertentu)
    }
  }

  return await new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({
        source: img,
        width: img.naturalWidth || img.width || 640,
        height: img.naturalHeight || img.height || 640,
        cleanup: () => URL.revokeObjectURL(objectUrl),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('File gambar tidak dapat dibaca oleh perangkat ini. Gunakan format PNG/JPG/WebP.'));
    };
    img.src = objectUrl;
  });
}

function isImageFileCompat(file: File): boolean {
  if (file.type && file.type.startsWith('image/')) return true;
  return /\.(png|jpe?g|webp|gif|bmp|heic|heif|svg)$/i.test(file.name || '');
}

function encodeCanvasWithinLimit(
  source: CanvasImageSource,
  srcWidth: number,
  srcHeight: number,
  dimSteps: number[],
  maxBytes: number,
  maxCharLen: number
): { dataUrl: string; sizeKb: number; width: number; height: number } | null {
  const qualities = [0.85, 0.72, 0.58, 0.45, 0.35];

  for (const maxDim of dimSteps) {
    let width = Math.max(srcWidth, 1);
    let height = Math.max(srcHeight, 1);
    if (width > maxDim || height > maxDim) {
      const ratio = Math.min(maxDim / width, maxDim / height);
      width = Math.max(Math.round(width * ratio), 1);
      height = Math.max(Math.round(height * ratio), 1);
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Gagal memproses kanvas gambar.');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(source, 0, 0, width, height);

    for (const mime of ['image/webp', 'image/jpeg'] as const) {
      for (const q of qualities) {
        const dataUrl = canvas.toDataURL(mime, q);
        if (mime === 'image/webp' && !dataUrl.startsWith('data:image/webp')) {
          break; // WebView tidak mendukung encoding WebP, langsung pakai JPEG
        }
        const approxBytes = Math.ceil((dataUrl.length * 3) / 4);
        if (approxBytes <= maxBytes && dataUrl.length <= maxCharLen) {
          return {
            dataUrl,
            sizeKb: Math.max(1, Math.round(approxBytes / 1024)),
            width,
            height,
          };
        }
      }
    }
  }

  return null;
}

export async function compressQrImageToDataUrl(file: File): Promise<{
  dataUrl: string;
  sizeKb: number;
}> {
  if (!isImageFileCompat(file)) {
    throw new Error('File harus berupa gambar (PNG, JPG, atau WebP).');
  }

  const loaded = await loadImageSourceForCanvas(file);
  try {
    const encoded = encodeCanvasWithinLimit(
      loaded.source,
      loaded.width,
      loaded.height,
      [640, 480, 360, 280],
      300 * 1024,
      420000
    );
    if (!encoded) {
      throw new Error('Ukuran gambar QR melebihi batas maksimal 300 KB setelah kompresi.');
    }
    return {
      dataUrl: encoded.dataUrl,
      sizeKb: encoded.sizeKb,
    };
  } finally {
    loaded.cleanup();
  }
}

export async function compressPromoPosterToDataUrl(file: File): Promise<{
  dataUrl: string;
  sizeKb: number;
  width: number;
  height: number;
}> {
  if (!isImageFileCompat(file)) {
    throw new Error('File harus berupa gambar poster (PNG, JPG, atau WebP).');
  }

  const loaded = await loadImageSourceForCanvas(file);
  try {
    const encoded = encodeCanvasWithinLimit(
      loaded.source,
      loaded.width,
      loaded.height,
      [1080, 840, 640, 480],
      380 * 1024,
      550000
    );
    if (!encoded) {
      throw new Error('Ukuran poster promosi melebihi batas maksimal 380 KB setelah kompresi.');
    }
    return encoded;
  } finally {
    loaded.cleanup();
  }
}
