/**
 * MODUL PENGHUBUNG COIN SERVER <-> APLIKASI CLIENT (WEB & ANDROID APK)
 * Salin file ini ke proyek aplikasi Client Anda (misal: src/lib/clientConnector.ts).
 * Membutuhkan dependensi: @supabase/supabase-js
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface CoinConnectorConfig {
  serverCode: string;
  clientAccessKey: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  email?: string;
}

export interface ApprovedOrderNotification {
  order_code: string;
  no_wa: string;
  package_name?: string;
  package_type?: 'COIN' | 'UNLIMITED' | 'NEGO';
  coin_amount?: number;
  duration_months?: number;
  total_coins?: number;
  synced_at: string;
}

export interface OrderApprovalCallbacks {
  onStatusUpdate: (statusData: Record<string, unknown>) => void;
  onOrderApproved?: (notice: ApprovedOrderNotification) => void;
  onConfigUpdate?: () => void;
}

export interface ConnectorCoinPackage {
  id: string;
  name: string;
  package_type: 'COIN' | 'UNLIMITED' | 'NEGO';
  coin_amount: number;
  duration_months: number;
  price_idr: number;
  service_fee_percent?: number;
  tax_percent?: number;
  discount_percent?: number;
  promo_active?: boolean;
  promo_poster_url?: string;
  promo_interval_minutes?: number;
  description: string;
  qr_code_url: string;
  is_active: boolean;
  sort_order: number;
}

export interface ConnectorPricingBreakdown {
  basePrice: number;
  serviceFeePercent: number;
  taxPercent: number;
  discountPercent: number;
  serviceFeeAmount: number;
  taxAmount: number;
  discountAmount: number;
  finalPrice: number;
  hasAdjustments: boolean;
}

/**
 * Hitung rincian harga akhir paket (Harga Dasar - Diskon % + Layanan % + Pajak %)
 * identik dengan perhitungan server & halaman Pusat Coin.
 */
export function computeConnectorPackagePricing(
  pkg: Pick<
    ConnectorCoinPackage,
    'package_type' | 'price_idr' | 'service_fee_percent' | 'tax_percent' | 'discount_percent'
  >
): ConnectorPricingBreakdown {
  if (pkg.package_type === 'NEGO') {
    return {
      basePrice: 0,
      serviceFeePercent: 0,
      taxPercent: 0,
      discountPercent: 0,
      serviceFeeAmount: 0,
      taxAmount: 0,
      discountAmount: 0,
      finalPrice: 0,
      hasAdjustments: false,
    };
  }
  const basePrice = Math.max(0, Math.round(Number(pkg.price_idr) || 0));
  const serviceFeePercent = Math.min(Math.max(Number(pkg.service_fee_percent) || 0, 0), 100);
  const taxPercent = Math.min(Math.max(Number(pkg.tax_percent) || 0, 0), 100);
  const discountPercent = Math.min(Math.max(Number(pkg.discount_percent) || 0, 0), 100);
  const discountAmount = Math.round((basePrice * discountPercent) / 100);
  const serviceFeeAmount = Math.round((basePrice * serviceFeePercent) / 100);
  const taxAmount = Math.round((basePrice * taxPercent) / 100);
  return {
    basePrice,
    serviceFeePercent,
    taxPercent,
    discountPercent,
    serviceFeeAmount,
    taxAmount,
    discountAmount,
    finalPrice: Math.max(0, basePrice - discountAmount + serviceFeeAmount + taxAmount),
    hasAdjustments: serviceFeePercent > 0 || taxPercent > 0 || discountPercent > 0,
  };
}

const CLIENT_PROMO_LAST_SHOWN_PREFIX = 'mahika_promo_last_shown_';

/**
 * Filter paket promosi aktif yang waktunya muncul berdasarkan promo_interval_minutes.
 * - promo_interval_minutes <= 0: selalu tampil terus.
 * - promo_interval_minutes > 0: muncul otomatis setiap N menit selama displayWindowMs (default 30 detik).
 */
export function filterDuePromoPackages(
  packages: ConnectorCoinPackage[],
  visibleUntilMap: Record<string, number>,
  displayWindowMs = 30_000,
  nowMs = Date.now()
): ConnectorCoinPackage[] {
  return packages.filter((pkg) => {
    if (!pkg.is_active || !pkg.promo_active || !pkg.promo_poster_url) return false;
    const intervalMins = Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0);
    if (intervalMins <= 0) return true;

    const currentUntil = visibleUntilMap[pkg.id] || 0;
    if (currentUntil > nowMs) return true;

    let lastShown = 0;
    try {
      lastShown = Number(localStorage.getItem(`${CLIENT_PROMO_LAST_SHOWN_PREFIX}${pkg.id}`) || '0') || 0;
    } catch {
      lastShown = 0;
    }
    if (!lastShown || nowMs - lastShown >= intervalMins * 60_000) {
      visibleUntilMap[pkg.id] = nowMs + displayWindowMs;
      try {
        localStorage.setItem(`${CLIENT_PROMO_LAST_SHOWN_PREFIX}${pkg.id}`, String(nowMs));
      } catch {
        // Abaikan jika storage terbatas
      }
      return true;
    }
    return false;
  });
}

const CLIENT_EMAIL_KEY = 'mahika_client_email_v1';

export class CoinServerConnector {
  private readonly client: SupabaseClient;
  private readonly config: CoinConnectorConfig;

  constructor(config: CoinConnectorConfig) {
    this.config = config;
    this.client = createClient(config.supabaseUrl, config.supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  /**
   * Normalisasi & validasi alamat email untuk aturan 1 Email = 1 No HP (Bebas Device).
   */
  static normalizeEmail(raw: string): string | null {
    const clean = (raw || '').trim().toLowerCase();
    if (!clean || clean.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      return null;
    }
    return clean;
  }

  /**
   * Simpan email client yang sedang login agar tetap sinkron dengan nomor HP/WA di perangkat mana pun.
   */
  static saveClientEmail(rawEmail: string): string | null {
    const email = CoinServerConnector.normalizeEmail(rawEmail);
    if (!email) return null;
    try {
      localStorage.setItem(CLIENT_EMAIL_KEY, email);
    } catch {
      // Abaikan
    }
    try {
      sessionStorage.setItem(CLIENT_EMAIL_KEY, email);
    } catch {
      // Abaikan
    }
    return email;
  }

  static getSavedClientEmail(): string | null {
    const candidates: Array<string | null> = [];
    try {
      candidates.push(localStorage.getItem(CLIENT_EMAIL_KEY));
    } catch {
      // Abaikan
    }
    try {
      candidates.push(sessionStorage.getItem(CLIENT_EMAIL_KEY));
    } catch {
      // Abaikan
    }
    for (const c of candidates) {
      const normalized = c ? CoinServerConnector.normalizeEmail(c) : null;
      if (normalized) return normalized;
    }
    return null;
  }

  static clearSavedClientEmail(): void {
    try {
      localStorage.removeItem(CLIENT_EMAIL_KEY);
    } catch {
      // Abaikan
    }
    try {
      sessionStorage.removeItem(CLIENT_EMAIL_KEY);
    } catch {
      // Abaikan
    }
  }

  /**
   * Deteksi apakah error berasal dari aturan 1 Email = 1 Nomor HP/WA.
   */
  static isEmailBindingError(err: unknown): boolean {
    const upper = (err instanceof Error ? err.message : String(err || '')).toUpperCase();
    return (
      upper.includes('EMAIL_ALREADY_BOUND') ||
      upper.includes('WA_BOUND_TO_OTHER_EMAIL') ||
      upper.includes('INVALID_CLIENT_EMAIL')
    );
  }

  private resolveEmail(rawEmail?: string): string {
    const candidate = (rawEmail ?? this.config.email ?? '').trim();
    if (!candidate) return '';
    const normalized = CoinServerConnector.normalizeEmail(candidate);
    if (!normalized) {
      throw new Error('Format alamat email tidak valid.');
    }
    return normalized;
  }

  /**
   * Normalisasi nomor HP/WA ke standar 08xxxxxxxxxx
   */
  static normalizePhone08(raw: string): string | null {
    let clean = (raw || '').replace(/[^0-9]/g, '');
    if (clean.startsWith('62')) clean = '0' + clean.slice(2);
    else if (clean.startsWith('8')) clean = '0' + clean;
    if (!clean.startsWith('08') || clean.length < 10 || clean.length > 14) return null;
    return clean;
  }

  /**
   * Simpan nomor HP/WA client secara permanen agar tidak hilang saat disegarkan / buka ulang app
   */
  static saveClientPhone(rawPhone: string): string | null {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) return null;
    const key = 'mahika_client_wa_v1';
    try {
      localStorage.setItem(key, phone);
    } catch {
      // Abaikan
    }
    try {
      sessionStorage.setItem(key, phone);
    } catch {
      // Abaikan
    }
    try {
      if (typeof document !== 'undefined') {
        document.cookie = `${key}=${encodeURIComponent(phone)}; path=/; max-age=31536000; SameSite=Lax`;
      }
    } catch {
      // Abaikan
    }
    return phone;
  }

  /**
   * Ambil nomor HP/WA client yang tersimpan (tahan refresh)
   */
  static getSavedClientPhone(): string | null {
    const key = 'mahika_client_wa_v1';
    const candidates: Array<string | null> = [];
    try {
      candidates.push(localStorage.getItem(key));
    } catch {
      // Abaikan
    }
    try {
      candidates.push(sessionStorage.getItem(key));
    } catch {
      // Abaikan
    }
    try {
      if (typeof document !== 'undefined') {
        const m = document.cookie.split('; ').find((r) => r.startsWith(`${key}=`));
        if (m) candidates.push(decodeURIComponent(m.split('=').slice(1).join('=')));
      }
    } catch {
      // Abaikan
    }
    for (const c of candidates) {
      const normalized = c ? CoinServerConnector.normalizePhone08(c) : null;
      if (normalized) return normalized;
    }
    return null;
  }

  /**
   * Hapus nomor WA tersimpan (panggil hanya saat user logout akun client)
   */
  static clearSavedClientPhone(): void {
    const key = 'mahika_client_wa_v1';
    try {
      localStorage.removeItem(key);
    } catch {
      // Abaikan
    }
    try {
      sessionStorage.removeItem(key);
    } catch {
      // Abaikan
    }
    try {
      if (typeof document !== 'undefined') {
        document.cookie = `${key}=; path=/; max-age=0; SameSite=Lax`;
      }
    } catch {
      // Abaikan
    }
  }

  /**
   * Cek status server (maintenance / blokir / integritas / aturan 1 Email = 1 No HP) & ambil saldo client.
   * Bebas dipakai di perangkat mana saja selama pasangan Email & No HP/WA sesuai.
   */
  async getStatus(rawPhone: string, rawEmail?: string) {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) throw new Error('Nomor HP/WA tidak valid (wajib format 08...).');
    const email = this.resolveEmail(rawEmail);

    const { data, error } = await this.client.rpc('rpc_client_get_status', {
      p_no_wa: phone,
      p_app_signature: this.config.clientAccessKey,
      p_email: email,
    });
    if (error) throw new Error(error.message);
    return data;
  }

  /**
   * Potong 1 Coin untuk 1 Transaksi (atau 0 jika Unlimited aktif).
   */
  async consumeTransaction(rawPhone: string, refCode = '', rawEmail?: string) {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) throw new Error('Nomor HP/WA tidak valid.');
    const email = this.resolveEmail(rawEmail);

    const { data, error } = await this.client.rpc('rpc_client_consume_coins', {
      p_no_wa: phone,
      p_action_type: 'TRANSAKSI',
      p_ref_code: refCode,
      p_app_signature: this.config.clientAccessKey,
      p_email: email,
    });
    if (error) throw new Error(error.message);
    return data;
  }

  /**
   * Potong 50 Coin untuk 1 Ekspor Data (atau 0 jika Unlimited aktif).
   */
  async consumeExport(rawPhone: string, refCode = '', rawEmail?: string) {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) throw new Error('Nomor HP/WA tidak valid.');
    const email = this.resolveEmail(rawEmail);

    const { data, error } = await this.client.rpc('rpc_client_consume_coins', {
      p_no_wa: phone,
      p_action_type: 'EKSPOR',
      p_ref_code: refCode,
      p_app_signature: this.config.clientAccessKey,
      p_email: email,
    });
    if (error) throw new Error(error.message);
    return data;
  }

  /**
   * Buat Order Pembelian Coin (menghasilkan ORD-YYYYMMDD-XXXX + QR Code khusus paket).
   */
  async createOrder(rawPhone: string, packageId: string, rawEmail?: string) {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) throw new Error('Nomor HP/WA tidak valid.');
    const email = this.resolveEmail(rawEmail);

    const { data, error } = await this.client.rpc('rpc_client_create_order', {
      p_no_wa: phone,
      p_package_id: packageId,
      p_app_signature: this.config.clientAccessKey,
      p_email: email,
    });
    if (error) throw new Error(error.message);

    try {
      const ord = (data as { order?: { id?: string; order_code?: string; package_name?: string; amount_idr?: number } })?.order;
      const ch = this.client.channel('mahika-admin-orders');
      ch.subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          void ch
            .send({
              type: 'broadcast',
              event: 'new-order',
              payload: {
                order_id: ord?.id,
                order_code: ord?.order_code,
                package_name: ord?.package_name,
                amount_idr: ord?.amount_idr,
                created_at: new Date().toISOString(),
              },
            })
            .finally(() => {
              void this.client.removeChannel(ch);
            });
        }
      });
    } catch {
      // Abaikan jika realtime sedang tidak tersambung; trigger DB tetap aktif
    }

    return data;
  }

  /**
   * Sinkronkan daftar paket aktif dan info pembayaran terbaru dari cloud Supabase
   * lalu simpan ke penyimpanan cloud/lokal aplikasi client.
   */
  async syncPackagesAndPayment(rawPhone: string, rawEmail?: string) {
    const [statusRes, pkgRes] = await Promise.all([
      this.getStatus(rawPhone, rawEmail),
      this.client
        .from('coin_packages')
        .select('id, name, package_type, coin_amount, duration_months, price_idr, service_fee_percent, tax_percent, discount_percent, promo_active, promo_poster_url, promo_interval_minutes, description, qr_code_url, is_active, sort_order')
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
    ]);
    if (pkgRes.error) throw new Error(pkgRes.error.message);

    const snapshot = {
      packages: pkgRes.data || [],
      payment_info: statusRes?.payment_info || null,
      maintenance_mode: Boolean(statusRes?.maintenance_mode),
      synced_at: new Date().toISOString(),
    };
    try {
      localStorage.setItem('mahika_client_cloud_snapshot', JSON.stringify(snapshot));
    } catch {
      // Abaikan jika storage terbatas
    }
    return snapshot;
  }

  /**
   * Berlangganan pembaruan paket & pembayaran secara real-time dari cloud Supabase.
   */
  subscribeConfigUpdates(onUpdate: () => void) {
    const channel = this.client
      .channel('mahika-client-config-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'coin_packages' }, () => {
        onUpdate();
      })
      .subscribe();

    return () => {
      this.client.removeChannel(channel);
    };
  }

  /**
   * Berlangganan persetujuan order & pembaruan saldo coin secara otomatis (real-time).
   * Saat Admin menekan "Setujui", saldo di Client langsung terupdate dan memicu notifikasi "Pembelian Berhasil".
   * Hemat egress: hanya melakukan cek cadangan setiap 10 detik JIKA ada order berstatus PENDING.
   */
  subscribeOrderApproval(rawPhone: string, callbacks: OrderApprovalCallbacks, rawEmail?: string) {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) throw new Error('Nomor HP/WA tidak valid (wajib format 08...).');
    const resolvedEmail = this.resolveEmail(rawEmail);

    const seenKey = `mahika_seen_approved_${phone}`;
    let seenCodes: Set<string>;
    try {
      seenCodes = new Set(JSON.parse(localStorage.getItem(seenKey) || '[]'));
    } catch {
      seenCodes = new Set();
    }
    const pendingCodes = new Set<string>();
    let timer: ReturnType<typeof setInterval> | null = null;
    let disposed = false;

    const saveSeen = () => {
      try {
        localStorage.setItem(seenKey, JSON.stringify(Array.from(seenCodes).slice(-30)));
      } catch {
        // Abaikan
      }
    };

    const syncNow = async () => {
      if (disposed) return;
      try {
        const res = await this.getStatus(phone, resolvedEmail);
        if (disposed) return;
        callbacks.onStatusUpdate(res);

        const orders = Array.isArray(res?.recent_orders) ? res.recent_orders : [];
        let hasPending = false;

        for (const ord of orders) {
          if (ord.status === 'PENDING') {
            hasPending = true;
            pendingCodes.add(ord.order_code);
          } else if (ord.status === 'APPROVED' && !seenCodes.has(ord.order_code)) {
            const approvedAt = new Date(ord.processed_at || ord.created_at).getTime();
            const isFresh = pendingCodes.has(ord.order_code) || Date.now() - approvedAt <= 180000;
            seenCodes.add(ord.order_code);
            pendingCodes.delete(ord.order_code);
            if (isFresh) {
              callbacks.onOrderApproved?.({
                order_code: ord.order_code,
                no_wa: phone,
                package_name: ord.package_name,
                package_type: ord.package_type,
                coin_amount: ord.coin_amount,
                duration_months: ord.duration_months,
                total_coins: res?.client?.total_coins,
                synced_at: ord.processed_at || new Date().toISOString(),
              });
            }
          }
        }
        saveSeen();

        if (hasPending && !timer) {
          timer = setInterval(() => {
            if (typeof document === 'undefined' || document.visibilityState === 'visible') {
              void syncNow();
            }
          }, 10000);
        } else if (!hasPending && timer) {
          clearInterval(timer);
          timer = null;
        }
      } catch {
        // Abaikan error sementara saat reconnect
      }
    };

    const channel = this.client
      .channel('mahika-client-sync', { config: { broadcast: { self: false } } })
      .on('broadcast', { event: 'sync' }, ({ payload }) => {
        if (!payload) return;
        if (payload.event === 'CONFIG_UPDATED') {
          callbacks.onConfigUpdate?.();
          void syncNow();
          return;
        }
        if (payload.no_wa && payload.no_wa !== phone) return;

        if (payload.event === 'ORDER_APPROVED' && payload.order_code && !seenCodes.has(payload.order_code)) {
          seenCodes.add(payload.order_code);
          pendingCodes.delete(payload.order_code);
          saveSeen();
          callbacks.onOrderApproved?.({
            order_code: payload.order_code,
            no_wa: phone,
            package_name: payload.package_name,
            package_type: payload.package_type,
            coin_amount: payload.coin_amount,
            duration_months: payload.duration_months,
            total_coins: payload.total_coins,
            synced_at: payload.synced_at || new Date().toISOString(),
          });
        }
        void syncNow();
      })
      .subscribe();

    const onWindowFocus = () => {
      void syncNow();
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('focus', onWindowFocus);
    }

    void syncNow();

    return () => {
      disposed = true;
      if (timer) clearInterval(timer);
      if (typeof window !== 'undefined') {
        window.removeEventListener('focus', onWindowFocus);
      }
      this.client.removeChannel(channel);
    };
  }
}
