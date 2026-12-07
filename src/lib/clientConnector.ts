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
}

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
   * Cek status server (maintenance / blokir / integritas) & ambil saldo terpisah client.
   * Panggil saat aplikasi dibuka, tombol Segarkan ditekan, atau sebelum transaksi.
   */
  async getStatus(rawPhone: string) {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) throw new Error('Nomor HP/WA tidak valid (wajib format 08...).');

    const { data, error } = await this.client.rpc('rpc_client_get_status', {
      p_no_wa: phone,
      p_app_signature: this.config.clientAccessKey,
    });
    if (error) throw new Error(error.message);
    return data;
  }

  /**
   * Potong 1 Coin untuk 1 Transaksi (atau 0 jika Unlimited aktif).
   */
  async consumeTransaction(rawPhone: string, refCode = '') {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) throw new Error('Nomor HP/WA tidak valid.');

    const { data, error } = await this.client.rpc('rpc_client_consume_coins', {
      p_no_wa: phone,
      p_action_type: 'TRANSAKSI',
      p_ref_code: refCode,
      p_app_signature: this.config.clientAccessKey,
    });
    if (error) throw new Error(error.message);
    return data;
  }

  /**
   * Potong 50 Coin untuk 1 Ekspor Data (atau 0 jika Unlimited aktif).
   */
  async consumeExport(rawPhone: string, refCode = '') {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) throw new Error('Nomor HP/WA tidak valid.');

    const { data, error } = await this.client.rpc('rpc_client_consume_coins', {
      p_no_wa: phone,
      p_action_type: 'EKSPOR',
      p_ref_code: refCode,
      p_app_signature: this.config.clientAccessKey,
    });
    if (error) throw new Error(error.message);
    return data;
  }

  /**
   * Buat Order Pembelian Coin (menghasilkan ORD-YYYYMMDD-XXXX + QR Code khusus paket).
   */
  async createOrder(rawPhone: string, packageId: string) {
    const phone = CoinServerConnector.normalizePhone08(rawPhone);
    if (!phone) throw new Error('Nomor HP/WA tidak valid.');

    const { data, error } = await this.client.rpc('rpc_client_create_order', {
      p_no_wa: phone,
      p_package_id: packageId,
      p_app_signature: this.config.clientAccessKey,
    });
    if (error) throw new Error(error.message);
    return data;
  }
}
