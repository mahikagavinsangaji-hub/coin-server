import { Capacitor } from '@capacitor/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const envSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const envSupabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
const envApiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

const CUSTOM_SERVER_URL_KEY = 'cs_custom_server_url_v1';
const RUNTIME_SUPABASE_CFG_KEY = 'cs_runtime_supabase_cfg_v1';
const SAVED_SUPABASE_EMAILS_KEY = 'cs_supabase_recent_emails_v1';

export const APP_SIGNATURE = (import.meta.env.VITE_APP_SIGNATURE || 'CS-WEB-APK-2026-SIG').trim();

export interface RuntimeSupabaseMeta {
  url: string;
  anonKey: string;
  projectRef: string;
  projectName: string;
  email: string;
  source: 'runtime' | 'server' | 'env' | 'none';
}

interface StoredRuntimeSupabaseCfg {
  url: string;
  anonKey: string;
  projectRef?: string;
  projectName?: string;
  email?: string;
}

let serverHydratedConfig: StoredRuntimeSupabaseCfg | null = null;
let serverHydrationDone = false;
let cachedClient: SupabaseClient | null = null;
let cachedClientKey = '';

const configChangeListeners = new Set<() => void>();
const dbDisconnectListeners = new Set<(reason: string) => void>();
const cacheClearListeners = new Set<() => void>();

const PENDING_CACHE_SWEEP_KEY = 'cs_pending_cache_sweep_v1';

const TRANSIENT_CACHE_EXACT_KEYS = [
  'cs_packages_cache_v2',
  'cs_packages_cache_v3',
  'cs_dashboard_cache_v2',
  'cs_dashboard_cache_v3',
  'cs_client_cloud_snapshot_v1',
  'mahika_client_cloud_snapshot',
  'cs_client_sync_tick_v1',
  'cs_admin_order_tick_v1',
  'cs_last_daily_ping_ymd_v1',
  'cs_last_daily_ping_info_v1',
  'cs_active_client_wa_v1',
  'cs_active_client_wa_v2',
];

const ADMIN_SESSION_KEY = 'cs_admin_session_v1';
const ADMIN_SESSION_TARGET_KEY = 'cs_admin_session_supabase_url_v1';

export function recordAdminSessionTarget(explicitUrl?: string): void {
  if (typeof window === 'undefined') return;
  const target = (explicitUrl ?? getActiveSupabaseUrl()).trim().replace(/\/+$/, '') || '__sandbox__';
  try {
    localStorage.setItem(ADMIN_SESSION_TARGET_KEY, target);
  } catch {
    // Abaikan jika WebView membatasi localStorage
  }
}

export function clearStaleAdminSessionOnTargetChange(newUrl?: string): boolean {
  if (typeof window === 'undefined') return false;
  const nextTarget = (newUrl ?? getActiveSupabaseUrl()).trim().replace(/\/+$/, '') || '__sandbox__';
  try {
    const prevTarget = localStorage.getItem(ADMIN_SESSION_TARGET_KEY);
    if (prevTarget && prevTarget !== nextTarget) {
      localStorage.removeItem(ADMIN_SESSION_KEY);
      localStorage.removeItem(ADMIN_SESSION_TARGET_KEY);
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      return true;
    }
  } catch {
    // Abaikan
  }
  return false;
}

export function isDatabaseConnectionError(rawMessage: string): boolean {
  const msg = (rawMessage || '').trim();
  if (!msg) return false;
  const upper = msg.toUpperCase();
  const lower = msg.toLowerCase();

  // Error validasi bisnis, kredensial, skema/parameter RPC, atau ukuran payload berarti server/database terhubung
  if (
    upper.includes('INVALID_CREDENTIALS') ||
    upper.includes('INVALID_OLD_PASSWORD') ||
    upper.includes('WEAK_CREDENTIALS') ||
    upper.includes('UNAUTHORIZED_ADMIN_SESSION') ||
    upper.includes('INSUFFICIENT_COINS') ||
    upper.includes('NEXT_DAY_STOPPED') ||
    upper.includes('CLIENT_BLOCKED') ||
    upper.includes('DEVICE_LOCKED') ||
    upper.includes('EMAIL_ALREADY_BOUND') ||
    upper.includes('WA_BOUND_TO_OTHER_EMAIL') ||
    upper.includes('INVALID_CLIENT_EMAIL') ||
    upper.includes('INVALID_WA_NUMBER') ||
    upper.includes('INVALID_ADMIN_WA') ||
    upper.includes('INVALID_DELTA') ||
    upper.includes('INVALID_BUCKET') ||
    upper.includes('CUSTOMER_NOT_FOUND') ||
    upper.includes('ORDER_ALREADY_PROCESSED') ||
    upper.includes('ORDER_EXPIRED') ||
    upper.includes('PACKAGE_NOT_FOUND') ||
    upper.includes('UNAUTHORIZED_CLIENT_BUILD') ||
    upper.includes('QR_IMAGE_TOO_LARGE') ||
    upper.includes('POSTER_IMAGE_TOO_LARGE') ||
    upper.includes('PAYLOAD_TOO_LARGE') ||
    upper.includes('SCHEMA_NOT_READY') ||
    upper.includes('PGRST202') ||
    upper.includes('PGRST203')
  ) {
    return false;
  }

  return (
    upper.includes('SERVER_UNREACHABLE') ||
    upper.includes('SUPABASE_CONFIG_ERROR') ||
    upper.includes('APK_BACKEND_UNCONFIGURED') ||
    upper.includes('TIMEOUT_NETWORK') ||
    upper.includes('OFFLINE_NETWORK') ||
    upper.includes('SERVER_INVALID_RESPONSE') ||
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('load failed') ||
    lower.includes('fetch failed') ||
    lower.includes('database tidak terhubung') ||
    lower.includes('sedang paused') ||
    lower.includes('http 502') ||
    lower.includes('http 503') ||
    lower.includes('http 504')
  );
}

export function notifyDatabaseDisconnected(reason: string): void {
  const cleanReason =
    (reason || '').trim() ||
    'Koneksi ke database Supabase terputus. Silakan periksa dan hubungkan kembali.';
  for (const listener of dbDisconnectListeners) {
    try {
      listener(cleanReason);
    } catch {
      // Abaikan error listener
    }
  }
}

export function subscribeDatabaseDisconnected(listener: (reason: string) => void): () => void {
  dbDisconnectListeners.add(listener);
  return () => {
    dbDisconnectListeners.delete(listener);
  };
}

export function subscribeAppCacheClear(listener: () => void): () => void {
  cacheClearListeners.add(listener);
  return () => {
    cacheClearListeners.delete(listener);
  };
}

export function clearAppCaches(options?: { preserveNavigation?: boolean; includeAuth?: boolean }): void {
  if (typeof window === 'undefined') return;
  const preserveNavigation = Boolean(options?.preserveNavigation);
  const includeAuth = Boolean(options?.includeAuth);

  // 1. Bersihkan sessionStorage secara menyeluruh (cache dashboard & sesi sementara tab)
  try {
    sessionStorage.clear();
  } catch {
    // Abaikan jika WebView membatasi sessionStorage
  }

  // 2. Bersihkan cache pada localStorage dengan tetap menjaga preferensi koneksi Supabase & email
  try {
    const keysToRemove = new Set<string>(TRANSIENT_CACHE_EXACT_KEYS);
    if (!preserveNavigation) {
      keysToRemove.add('cs_active_route_v1');
      keysToRemove.add('cs_active_admin_tab_v1');
    }
    if (includeAuth) {
      keysToRemove.add(ADMIN_SESSION_KEY);
      keysToRemove.add(ADMIN_SESSION_TARGET_KEY);
    }

    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (
        k.startsWith('mahika_pending_orders_') ||
        k.startsWith('mahika_seen_approved_') ||
        k.startsWith('cs_dashboard_cache') ||
        k.startsWith('cs_packages_cache')
      ) {
        keysToRemove.add(k);
      }
    }

    for (const key of keysToRemove) {
      try {
        localStorage.removeItem(key);
      } catch {
        // Abaikan
      }
    }

    localStorage.setItem(PENDING_CACHE_SWEEP_KEY, '1');
  } catch {
    // Abaikan jika WebView membatasi localStorage
  }

  // 3. Reset state cache di memori modul
  for (const listener of cacheClearListeners) {
    try {
      listener();
    } catch {
      // Abaikan
    }
  }

  // 4. Hapus CacheStorage (Workbox / Service Worker / aset HTTP WebView)
  try {
    if ('caches' in window) {
      void caches
        .keys()
        .then((names) => Promise.all(names.map((name) => caches.delete(name))))
        .then(() => {
          try {
            localStorage.removeItem(PENDING_CACHE_SWEEP_KEY);
          } catch {
            // Abaikan
          }
        })
        .catch(() => {});
    }
  } catch {
    // Abaikan
  }
}

export function completePendingCacheSweep(): void {
  if (typeof window === 'undefined') return;
  try {
    const pending = localStorage.getItem(PENDING_CACHE_SWEEP_KEY);
    if (pending === '1') {
      clearAppCaches({ preserveNavigation: true, includeAuth: false });
    }
  } catch {
    // Abaikan
  }
}

export function isValidSupabaseUrl(raw: string): boolean {
  const cleaned = (raw || '').trim().replace(/\/+$/, '');
  if (!cleaned.startsWith('https://')) return false;
  try {
    const parsed = new URL(cleaned);
    return parsed.protocol === 'https:' && parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

export function isValidSupabaseAnonKey(raw: string): boolean {
  const cleaned = (raw || '').trim();
  return cleaned.length > 20 && !/\s/.test(cleaned);
}

export function extractProjectRefFromUrl(url: string): string {
  try {
    const host = new URL(url).hostname;
    const match = host.match(/^([a-z0-9-]+)\.supabase\./i);
    return match ? match[1] : '';
  } catch {
    return '';
  }
}

function readStoredRuntimeSupabaseCfg(): StoredRuntimeSupabaseCfg | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(RUNTIME_SUPABASE_CFG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredRuntimeSupabaseCfg>;
    const url = (parsed.url || '').trim().replace(/\/+$/, '');
    const anonKey = (parsed.anonKey || '').trim();
    if (!isValidSupabaseUrl(url) || !isValidSupabaseAnonKey(anonKey)) {
      return null;
    }
    return {
      url,
      anonKey,
      projectRef: (parsed.projectRef || '').trim() || extractProjectRefFromUrl(url),
      projectName: (parsed.projectName || '').trim(),
      email: (parsed.email || '').trim().toLowerCase(),
    };
  } catch {
    return null;
  }
}

function notifySupabaseConfigChange(): void {
  cachedClient = null;
  cachedClientKey = '';
  for (const listener of configChangeListeners) {
    try {
      listener();
    } catch {
      // Abaikan error listener individual
    }
  }
}

export function subscribeSupabaseConfigChange(listener: () => void): () => void {
  configChangeListeners.add(listener);
  return () => {
    configChangeListeners.delete(listener);
  };
}

export function getActiveSupabaseMeta(): RuntimeSupabaseMeta {
  const runtime = readStoredRuntimeSupabaseCfg();
  if (runtime) {
    return {
      url: runtime.url,
      anonKey: runtime.anonKey,
      projectRef: runtime.projectRef || extractProjectRefFromUrl(runtime.url),
      projectName: runtime.projectName || '',
      email: runtime.email || '',
      source: 'runtime',
    };
  }

  if (serverHydratedConfig && isValidSupabaseUrl(serverHydratedConfig.url) && isValidSupabaseAnonKey(serverHydratedConfig.anonKey)) {
    return {
      url: serverHydratedConfig.url,
      anonKey: serverHydratedConfig.anonKey,
      projectRef: serverHydratedConfig.projectRef || extractProjectRefFromUrl(serverHydratedConfig.url),
      projectName: serverHydratedConfig.projectName || '',
      email: serverHydratedConfig.email || '',
      source: 'server',
    };
  }

  if (isValidSupabaseUrl(envSupabaseUrl) && isValidSupabaseAnonKey(envSupabaseAnonKey)) {
    return {
      url: envSupabaseUrl,
      anonKey: envSupabaseAnonKey,
      projectRef: extractProjectRefFromUrl(envSupabaseUrl),
      projectName: '',
      email: '',
      source: 'env',
    };
  }

  return {
    url: '',
    anonKey: '',
    projectRef: '',
    projectName: '',
    email: '',
    source: 'none',
  };
}

export function isSupabaseReady(): boolean {
  const meta = getActiveSupabaseMeta();
  return isValidSupabaseUrl(meta.url) && isValidSupabaseAnonKey(meta.anonKey);
}

export function getActiveSupabaseUrl(): string {
  return getActiveSupabaseMeta().url;
}

export function getActiveSupabaseAnonKey(): string {
  return getActiveSupabaseMeta().anonKey;
}

export function getSupabaseClient(): SupabaseClient | null {
  const meta = getActiveSupabaseMeta();
  if (!isValidSupabaseUrl(meta.url) || !isValidSupabaseAnonKey(meta.anonKey)) {
    cachedClient = null;
    cachedClientKey = '';
    return null;
  }

  const nextKey = `${meta.url}::${meta.anonKey}`;
  if (cachedClient && cachedClientKey === nextKey) {
    return cachedClient;
  }

  cachedClient = createClient(meta.url, meta.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    realtime: {
      params: {
        eventsPerSecond: 10,
      },
    },
  });
  cachedClientKey = nextKey;
  return cachedClient;
}

export function setRuntimeSupabaseConfig(cfg: StoredRuntimeSupabaseCfg): boolean {
  const url = (cfg.url || '').trim().replace(/\/+$/, '');
  const anonKey = (cfg.anonKey || '').trim();
  if (!isValidSupabaseUrl(url) || !isValidSupabaseAnonKey(anonKey)) {
    return false;
  }
  const cleanEmail = (cfg.email || '').trim().toLowerCase();
  const payload: StoredRuntimeSupabaseCfg = {
    url,
    anonKey,
    projectRef: (cfg.projectRef || '').trim() || extractProjectRefFromUrl(url),
    projectName: (cfg.projectName || '').trim(),
    email: cleanEmail,
  };
  try {
    localStorage.setItem(RUNTIME_SUPABASE_CFG_KEY, JSON.stringify(payload));
  } catch {
    // Abaikan jika WebView memblokir localStorage
  }
  if (cleanEmail) {
    saveRecentSupabaseEmail(cleanEmail);
  }
  serverHydratedConfig = payload;
  clearStaleAdminSessionOnTargetChange(url);
  notifySupabaseConfigChange();
  return true;
}

export function clearRuntimeSupabaseConfig(): void {
  try {
    localStorage.removeItem(RUNTIME_SUPABASE_CFG_KEY);
  } catch {
    // Abaikan
  }
  serverHydratedConfig = null;
  clearStaleAdminSessionOnTargetChange();
  notifySupabaseConfigChange();
}

export function getSavedSupabaseEmails(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SAVED_SUPABASE_EMAILS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === 'string' && item.includes('@'))
      .map((s) => s.trim().toLowerCase())
      .slice(0, 6);
  } catch {
    return [];
  }
}

export function saveRecentSupabaseEmail(email: string): string[] {
  const clean = (email || '').trim().toLowerCase();
  if (!clean || !clean.includes('@')) return getSavedSupabaseEmails();
  const current = getSavedSupabaseEmails().filter((e) => e !== clean);
  const next = [clean, ...current].slice(0, 6);
  try {
    localStorage.setItem(SAVED_SUPABASE_EMAILS_KEY, JSON.stringify(next));
  } catch {
    // Abaikan
  }
  return next;
}

export function removeSavedSupabaseEmail(email: string): string[] {
  const clean = (email || '').trim().toLowerCase();
  const next = getSavedSupabaseEmails().filter((e) => e !== clean);
  try {
    localStorage.setItem(SAVED_SUPABASE_EMAILS_KEY, JSON.stringify(next));
  } catch {
    // Abaikan
  }
  return next;
}

export async function hydrateSupabaseConfigFromServer(force = false): Promise<boolean> {
  if (typeof window === 'undefined') return isSupabaseReady();
  if (serverHydrationDone && !force) {
    return isSupabaseReady();
  }
  if (isCapacitorNative() && !getApiBaseUrl()) {
    serverHydrationDone = true;
    return isSupabaseReady();
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(resolveApiUrl('/api/supabase/public-config'), {
      method: 'GET',
      signal: controller.signal,
    });
    const text = await res.text().catch(() => '');
    const trimmed = text.trim();
    if (!res.ok || !trimmed.startsWith('{')) {
      serverHydrationDone = true;
      return isSupabaseReady();
    }
    const data = JSON.parse(trimmed) as {
      configured?: boolean;
      supabaseUrl?: string;
      supabaseAnonKey?: string;
      projectRef?: string;
      projectName?: string;
      email?: string;
    };
    serverHydrationDone = true;
    if (
      data.configured &&
      data.supabaseUrl &&
      data.supabaseAnonKey &&
      isValidSupabaseUrl(data.supabaseUrl) &&
      isValidSupabaseAnonKey(data.supabaseAnonKey)
    ) {
      const prevMeta = getActiveSupabaseMeta();
      serverHydratedConfig = {
        url: data.supabaseUrl.trim().replace(/\/+$/, ''),
        anonKey: data.supabaseAnonKey.trim(),
        projectRef: (data.projectRef || '').trim() || extractProjectRefFromUrl(data.supabaseUrl),
        projectName: (data.projectName || '').trim(),
        email: (data.email || '').trim().toLowerCase(),
      };
      if (
        prevMeta.source !== 'runtime' &&
        (prevMeta.url !== serverHydratedConfig.url || prevMeta.anonKey !== serverHydratedConfig.anonKey)
      ) {
        clearStaleAdminSessionOnTargetChange(serverHydratedConfig.url);
        notifySupabaseConfigChange();
      }
      return true;
    }
    return isSupabaseReady();
  } catch {
    serverHydrationDone = true;
    return isSupabaseReady();
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function isCapacitorNative(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (Capacitor.isNativePlatform()) return true;
  } catch {
    // Abaikan jika plugin core belum siap
  }
  const proto = window.location?.protocol || '';
  return proto === 'capacitor:' || proto === 'ionic:' || proto === 'file:';
}

export function normalizeServerUrl(raw: string): string | null {
  const trimmed = (raw || '').trim().replace(/\/+$/, '');
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const isHttps = parsed.protocol === 'https:';
    const isLocalHttp =
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' ||
        parsed.hostname === '127.0.0.1' ||
        parsed.hostname === '10.0.2.2' ||
        parsed.hostname.startsWith('192.168.') ||
        parsed.hostname.startsWith('10.'));
    if (!isHttps && !isLocalHttp) return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

export function getCustomServerUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    const saved = localStorage.getItem(CUSTOM_SERVER_URL_KEY) || '';
    return normalizeServerUrl(saved) || '';
  } catch {
    return '';
  }
}

export function setCustomServerUrl(url: string): string | null {
  if (typeof window === 'undefined') return null;
  const cleaned = url.trim();
  if (!cleaned) {
    try {
      localStorage.removeItem(CUSTOM_SERVER_URL_KEY);
    } catch {
      // Abaikan
    }
    serverHydrationDone = false;
    return '';
  }
  const normalized = normalizeServerUrl(cleaned);
  if (!normalized) return null;
  try {
    localStorage.setItem(CUSTOM_SERVER_URL_KEY, normalized);
  } catch {
    // Abaikan
  }
  serverHydrationDone = false;
  return normalized;
}

export function getApiBaseUrl(): string {
  const custom = getCustomServerUrl();
  if (custom) return custom;
  const envNorm = normalizeServerUrl(envApiBaseUrl);
  return envNorm || '';
}

export function resolveApiUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const base = getApiBaseUrl();
  return base ? `${base}${cleanPath}` : cleanPath;
}

export function hasReachableBackend(): boolean {
  if (isSupabaseReady()) return true;
  if (!isCapacitorNative()) return true;
  return Boolean(getApiBaseUrl());
}
