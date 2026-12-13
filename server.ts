import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;

// ============================================================================
// ASIA/JAKARTA TIME ENGINE
// ============================================================================
function getJakartaParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }
  const ymd = `${map.year}-${map.month}-${map.day}`;
  const ym = `${map.year}-${map.month}`;
  const ymdCompact = `${map.year}${map.month}${map.day}`;
  const full = `${ymd} ${map.hour}:${map.minute}:${map.second}`;
  return { ymd, ym, ymdCompact, full };
}

function addMonthsIso(baseIso: string | null, months: number): string {
  const base = baseIso && new Date(baseIso).getTime() > Date.now() ? new Date(baseIso) : new Date();
  const next = new Date(base);
  next.setMonth(next.getMonth() + months);
  return next.toISOString();
}

function addThreeMonthsYmd(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + 3, d));
  return dt.toISOString().slice(0, 10);
}

/**
 * Normalisasi standar tunggal 08xxxxxxxxxx
 */
function normalizeWa(raw: string | undefined | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  let clean = raw.replace(/[^0-9]/g, '');
  if (!clean) return null;
  if (clean.startsWith('62')) clean = '0' + clean.slice(2);
  else if (clean.startsWith('8')) clean = '0' + clean;
  if (!clean.startsWith('08') || clean.length < 10 || clean.length > 14) return null;
  return clean;
}

// ============================================================================
// PASSWORD HASHING (SCRYPT) & RATE LIMITING
// ============================================================================
function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPasswordScrypt(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function sha256(val: string): string {
  return crypto.createHash('sha256').update(val).digest('hex');
}

const DEFAULT_PREHASHED_ADMIN =
  'c6ad372a2eb26d9a6d48484bac0863f6:03acb1a2c6486f13c1213171e9a70be5d255eaeb3102c8cbb54a3338e6375c15e317cf4343eedbd25d4e1382d5c48b67450e4221a9add9951a668e2a84a73740';

const adminCred = {
  username: (process.env.ADMIN_DEFAULT_USERNAME || 'admin').trim(),
  passwordHash: process.env.ADMIN_DEFAULT_PASSWORD
    ? hashPasswordScrypt(process.env.ADMIN_DEFAULT_PASSWORD)
    : DEFAULT_PREHASHED_ADMIN,
};

const adminSessions = new Map<string, { username: string; expiresAtMs: number }>();

function verifyAdminBearer(authHeader: string | undefined): string {
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token.length >= 16) {
      const tokenHash = sha256(token);
      const session = adminSessions.get(tokenHash);
      if (session && session.expiresAtMs > Date.now()) {
        return session.username;
      }
    }
  }
  throw new Error(
    'UNAUTHORIZED_ADMIN_SESSION: Sesi admin tidak valid atau sudah berakhir. Silakan login ulang.'
  );
}

// ============================================================================
// SANDBOX IN-MEMORY DATABASE
// ============================================================================
interface ClientRecord {
  no_wa: string;
  customer_name: string;
  customer_notes: string;
  coin_free: number;
  coin_reguler: number;
  coin_cadangan: number;
  cadangan_terpakai: number;
  reguler_monthly_quota: number;
  free_reset_month: string;
  reguler_reset_month: string;
  cadangan_reset_at: string;
  unlimited_until: string | null;
  stop_next_day: boolean;
  stop_triggered_date: string | null;
  used_coin_accumulator: number;
  server_purchase_units: number;
  is_blocked: boolean;
  block_reason: string;
  client_email: string;
  email_bound_at: string | null;
  created_at: string;
  updated_at: string;
}

interface OrderRecord {
  id: string;
  order_code: string;
  no_wa: string;
  package_id: string;
  package_name: string;
  package_type: 'COIN' | 'UNLIMITED' | 'NEGO';
  coin_amount: number;
  duration_months: number;
  amount_idr: number;
  qr_code_url?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';
  expires_at: string;
  processed_at: string | null;
  processed_by: string | null;
  notes: string;
  created_at: string;
}

interface LogRecord {
  id: number;
  no_wa: string;
  tipe_mutasi: string;
  perubahan_coin: number;
  saldo_setelah: number;
  referensi_kode: string;
  waktu: string;
}

const serverSettings = {
  server_code: 'SRV-CSH-2026-MAIN',
  admin_wa: '081234567890',
  bank_name: 'BCA',
  bank_account_no: '1234567890',
  bank_account_name: 'PT Coin Server Nusantara',
  qr_code_url: '',
  default_free_coins: 300,
  default_cadangan_coins: 100,
  maintenance_mode: false,
  block_unauthorized_client: false,
  client_app_signature: (process.env.VITE_APP_SIGNATURE || 'CS-WEB-APK-2026-SIG').trim(),
  updated_at: new Date().toISOString(),
};

interface PackageRecord {
  id: string;
  name: string;
  package_type: 'COIN' | 'UNLIMITED' | 'NEGO';
  coin_amount: number;
  duration_months: number;
  price_idr: number;
  service_fee_percent: number;
  tax_percent: number;
  discount_percent: number;
  promo_active: boolean;
  promo_poster_url: string;
  promo_interval_minutes: number;
  description: string;
  qr_code_url: string;
  is_active: boolean;
  sort_order: number;
}

function computePackageFinalPrice(pkg: {
  package_type: 'COIN' | 'UNLIMITED' | 'NEGO';
  price_idr: number;
  service_fee_percent?: number;
  tax_percent?: number;
  discount_percent?: number;
}): number {
  if (pkg.package_type === 'NEGO') return 0;
  const base = Math.max(Number(pkg.price_idr) || 0, 0);
  const discPct = Math.min(Math.max(Number(pkg.discount_percent) || 0, 0), 100);
  const servPct = Math.min(Math.max(Number(pkg.service_fee_percent) || 0, 0), 100);
  const taxPct = Math.min(Math.max(Number(pkg.tax_percent) || 0, 0), 100);
  const discAmt = Math.round((base * discPct) / 100);
  const servAmt = Math.round((base * servPct) / 100);
  const taxAmt = Math.round((base * taxPct) / 100);
  return Math.max(0, base - discAmt + servAmt + taxAmt);
}

const coinPackages: PackageRecord[] = [
  {
    id: 'pkg-300',
    name: 'Paket 300 Coin',
    package_type: 'COIN',
    coin_amount: 300,
    duration_months: 0,
    price_idr: 30000,
    service_fee_percent: 0,
    tax_percent: 0,
    discount_percent: 0,
    promo_active: false,
    promo_poster_url: '',
    promo_interval_minutes: 0,
    description: '300 Coin Reguler aktif bulanan tanpa masa hangus',
    qr_code_url: '',
    is_active: true,
    sort_order: 1,
  },
  {
    id: 'pkg-600',
    name: 'Paket 600 Coin',
    package_type: 'COIN',
    coin_amount: 600,
    duration_months: 0,
    price_idr: 50000,
    service_fee_percent: 0,
    tax_percent: 0,
    discount_percent: 0,
    promo_active: false,
    promo_poster_url: '',
    promo_interval_minutes: 0,
    description: '600 Coin Reguler hemat untuk operasional rutin',
    qr_code_url: '',
    is_active: true,
    sort_order: 2,
  },
  {
    id: 'pkg-1200',
    name: 'Paket 1.200 Coin',
    package_type: 'COIN',
    coin_amount: 1200,
    duration_months: 0,
    price_idr: 100000,
    service_fee_percent: 0,
    tax_percent: 0,
    discount_percent: 0,
    promo_active: false,
    promo_poster_url: '',
    promo_interval_minutes: 0,
    description: '1.200 Coin Reguler kapasitas besar dan ekonomis',
    qr_code_url: '',
    is_active: true,
    sort_order: 3,
  },
  {
    id: 'pkg-unl-1m',
    name: 'Paket 1 Bulan Unlimited Coin',
    package_type: 'UNLIMITED',
    coin_amount: 0,
    duration_months: 1,
    price_idr: 45000,
    service_fee_percent: 0,
    tax_percent: 0,
    discount_percent: 0,
    promo_active: false,
    promo_poster_url: '',
    promo_interval_minutes: 0,
    description: 'Transaksi & ekspor tanpa potong saldo selama 1 bulan',
    qr_code_url: '',
    is_active: true,
    sort_order: 4,
  },
  {
    id: 'pkg-unl-3m',
    name: 'Paket 3 Bulan Unlimited Coin',
    package_type: 'UNLIMITED',
    coin_amount: 0,
    duration_months: 3,
    price_idr: 149000,
    service_fee_percent: 0,
    tax_percent: 0,
    discount_percent: 0,
    promo_active: false,
    promo_poster_url: '',
    promo_interval_minutes: 0,
    description: 'Transaksi & ekspor tanpa batas selama 3 bulan penuh',
    qr_code_url: '',
    is_active: true,
    sort_order: 5,
  },
  {
    id: 'pkg-unl-1y',
    name: 'Paket 1 Tahun Unlimited Coin',
    package_type: 'NEGO',
    coin_amount: 0,
    duration_months: 12,
    price_idr: 0,
    service_fee_percent: 0,
    tax_percent: 0,
    discount_percent: 0,
    promo_active: false,
    promo_poster_url: '',
    promo_interval_minutes: 0,
    description:
      'Nego langsung via WhatsApp Admin Server. Harga pasti lebih terjangkau dibanding langganan jangka pendek berulang.',
    qr_code_url: '',
    is_active: true,
    sort_order: 6,
  },
];

const clientsMap = new Map<string, ClientRecord>();
const ordersList: OrderRecord[] = [];
const logsList: LogRecord[] = [];
let logSeq = 1;

(() => {
  const { ym, ymd, ymdCompact } = getJakartaParts();
  const sampleWa1 = '081122334455';
  clientsMap.set(sampleWa1, {
    no_wa: sampleWa1,
    customer_name: 'Toko Mandiri Jaya',
    customer_notes: 'Pelanggan prioritas wilayah Jakarta Selatan',
    coin_free: 12,
    coin_reguler: 0,
    coin_cadangan: 100,
    cadangan_terpakai: 0,
    reguler_monthly_quota: 0,
    free_reset_month: ym,
    reguler_reset_month: ym,
    cadangan_reset_at: ymd,
    unlimited_until: null,
    stop_next_day: false,
    stop_triggered_date: null,
    used_coin_accumulator: 1,
    server_purchase_units: 96,
    is_blocked: false,
    block_reason: '',
    client_email: 'mandirijaya@contoh.id',
    email_bound_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });

  const sampleWa2 = '085298765432';
  clientsMap.set(sampleWa2, {
    no_wa: sampleWa2,
    customer_name: 'CV Sinar Abadi',
    customer_notes: 'Langganan paket 3 bulan unlimited',
    coin_free: 300,
    coin_reguler: 600,
    coin_cadangan: 100,
    cadangan_terpakai: 0,
    reguler_monthly_quota: 0,
    free_reset_month: ym,
    reguler_reset_month: ym,
    cadangan_reset_at: ymd,
    unlimited_until: addMonthsIso(null, 2),
    stop_next_day: false,
    stop_triggered_date: null,
    used_coin_accumulator: 2,
    server_purchase_units: 42,
    is_blocked: false,
    block_reason: '',
    client_email: 'sinarabadi@contoh.id',
    email_bound_at: new Date(Date.now() - 86400000).toISOString(),
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 3600000).toISOString(),
  });

  const sampleWa3 = '081344556677';
  clientsMap.set(sampleWa3, {
    no_wa: sampleWa3,
    customer_name: 'Toko Berkah Sejahtera',
    customer_notes: 'Pelanggan rutin paket 1.200 Coin',
    coin_free: 210,
    coin_reguler: 1200,
    coin_cadangan: 100,
    cadangan_terpakai: 0,
    reguler_monthly_quota: 0,
    free_reset_month: ym,
    reguler_reset_month: ym,
    cadangan_reset_at: ymd,
    unlimited_until: null,
    stop_next_day: false,
    stop_triggered_date: null,
    used_coin_accumulator: 0,
    server_purchase_units: 75,
    is_blocked: false,
    block_reason: '',
    client_email: '',
    email_bound_at: null,
    created_at: new Date(Date.now() - 45 * 86400000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 3600000).toISOString(),
  });

  const sampleWa4 = '087811229988';
  clientsMap.set(sampleWa4, {
    no_wa: sampleWa4,
    customer_name: 'Warung Maju Jaya',
    customer_notes: 'Paket 1 Bulan Unlimited aktif',
    coin_free: 300,
    coin_reguler: 150,
    coin_cadangan: 100,
    cadangan_terpakai: 0,
    reguler_monthly_quota: 0,
    free_reset_month: ym,
    reguler_reset_month: ym,
    cadangan_reset_at: ymd,
    unlimited_until: addMonthsIso(null, 1),
    stop_next_day: false,
    stop_triggered_date: null,
    used_coin_accumulator: 1,
    server_purchase_units: 31,
    is_blocked: false,
    block_reason: '',
    client_email: 'majujaya@contoh.id',
    email_bound_at: new Date(Date.now() - 90 * 86400000).toISOString(),
    created_at: new Date(Date.now() - 90 * 86400000).toISOString(),
    updated_at: new Date(Date.now() - 5 * 3600000).toISOString(),
  });

  const sampleWa5 = '082199887766';
  clientsMap.set(sampleWa5, {
    no_wa: sampleWa5,
    customer_name: 'Kios Digital Mandiri',
    customer_notes: 'Dibatasi sementara karena konfirmasi pembayaran ganda',
    coin_free: 0,
    coin_reguler: 0,
    coin_cadangan: 0,
    cadangan_terpakai: 100,
    reguler_monthly_quota: 0,
    free_reset_month: ym,
    reguler_reset_month: ym,
    cadangan_reset_at: ymd,
    unlimited_until: null,
    stop_next_day: true,
    stop_triggered_date: ymd,
    used_coin_accumulator: 2,
    server_purchase_units: 18,
    is_blocked: true,
    block_reason: 'Verifikasi ulang mutasi transfer',
    client_email: '',
    email_bound_at: null,
    created_at: new Date(Date.now() - 120 * 86400000).toISOString(),
    updated_at: new Date(Date.now() - 12 * 3600000).toISOString(),
  });

  ordersList.push({
    id: crypto.randomUUID(),
    order_code: `ORD-${ymdCompact}-7A2F`,
    no_wa: sampleWa1,
    package_id: 'pkg-300',
    package_name: 'Paket 300 Coin',
    package_type: 'COIN',
    coin_amount: 300,
    duration_months: 0,
    amount_idr: 30000,
    status: 'PENDING',
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    processed_at: null,
    processed_by: null,
    notes: '',
    created_at: new Date().toISOString(),
  });

  const historicalSeeds: Array<{
    daysAgo: number;
    wa: string;
    pkgIdx: number;
    status: 'APPROVED' | 'REJECTED' | 'EXPIRED';
    suffix: string;
  }> = [
    { daysAgo: 2, wa: sampleWa3, pkgIdx: 2, status: 'APPROVED', suffix: '9B1C' },
    { daysAgo: 4, wa: sampleWa4, pkgIdx: 3, status: 'APPROVED', suffix: '4E8A' },
    { daysAgo: 8, wa: sampleWa2, pkgIdx: 4, status: 'APPROVED', suffix: '3D2F' },
    { daysAgo: 11, wa: sampleWa1, pkgIdx: 1, status: 'APPROVED', suffix: '6C7B' },
    { daysAgo: 15, wa: sampleWa3, pkgIdx: 1, status: 'APPROVED', suffix: '1A5D' },
    { daysAgo: 20, wa: sampleWa5, pkgIdx: 0, status: 'EXPIRED', suffix: '8F0E' },
    { daysAgo: 24, wa: sampleWa2, pkgIdx: 2, status: 'APPROVED', suffix: '2B4C' },
    { daysAgo: 31, wa: sampleWa4, pkgIdx: 3, status: 'APPROVED', suffix: '5E9A' },
    { daysAgo: 38, wa: sampleWa3, pkgIdx: 2, status: 'APPROVED', suffix: '7C3B' },
    { daysAgo: 46, wa: sampleWa1, pkgIdx: 0, status: 'APPROVED', suffix: '9D6A' },
    { daysAgo: 52, wa: sampleWa2, pkgIdx: 1, status: 'REJECTED', suffix: '0A8F' },
    { daysAgo: 68, wa: sampleWa3, pkgIdx: 2, status: 'APPROVED', suffix: '4B2E' },
    { daysAgo: 84, wa: sampleWa4, pkgIdx: 4, status: 'APPROVED', suffix: '6E1D' },
    { daysAgo: 105, wa: sampleWa2, pkgIdx: 1, status: 'APPROVED', suffix: '3A9C' },
    { daysAgo: 132, wa: sampleWa3, pkgIdx: 2, status: 'APPROVED', suffix: '8C4F' },
    { daysAgo: 155, wa: sampleWa1, pkgIdx: 0, status: 'APPROVED', suffix: '2F7B' },
  ];

  for (const h of historicalSeeds) {
    const pkg = coinPackages[h.pkgIdx];
    const createdAt = new Date(Date.now() - h.daysAgo * 86400000);
    const { ymdCompact: compact } = getJakartaParts(createdAt);
    ordersList.push({
      id: crypto.randomUUID(),
      order_code: `ORD-${compact}-${h.suffix}`,
      no_wa: h.wa,
      package_id: pkg.id,
      package_name: pkg.name,
      package_type: pkg.package_type,
      coin_amount: pkg.coin_amount,
      duration_months: pkg.duration_months,
      amount_idr: pkg.price_idr,
      status: h.status,
      expires_at: new Date(createdAt.getTime() + 86400000).toISOString(),
      processed_at: new Date(createdAt.getTime() + 1800000).toISOString(),
      processed_by: h.status === 'EXPIRED' ? null : 'admin',
      notes: h.status === 'EXPIRED' ? 'Kedaluwarsa otomatis (>24 jam)' : '',
      created_at: createdAt.toISOString(),
    });
  }
})();

function insertLog(noWa: string, tipe: string, change: number, after: number, ref: string) {
  logsList.unshift({
    id: logSeq++,
    no_wa: noWa,
    tipe_mutasi: tipe,
    perubahan_coin: change,
    saldo_setelah: after,
    referensi_kode: ref,
    waktu: new Date().toISOString(),
  });
}

function expireStaleOrders(filterWa?: string) {
  const nowMs = Date.now();
  for (const o of ordersList) {
    if (o.status === 'PENDING' && (!filterWa || o.no_wa === filterWa)) {
      if (new Date(o.expires_at).getTime() <= nowMs) {
        o.status = 'EXPIRED';
        o.processed_at = new Date().toISOString();
        o.notes = 'Kedaluwarsa otomatis (>24 jam)';
      }
    }
  }
}

function normalizeClientEmail(raw: unknown): string | null {
  const clean = String(raw || '').trim().toLowerCase();
  if (!clean) return '';
  if (clean.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    return null;
  }
  return clean;
}

function checkClientIntegrity(noWa: string | null, appSig: string | undefined) {
  // Catatan: Ketika maintenance_mode aktif, transaksi client TIDAK diblokir melainkan dibebaskan (0 coin)
  if (serverSettings.block_unauthorized_client && (appSig || '') !== serverSettings.client_app_signature) {
    throw new Error(
      'UNAUTHORIZED_CLIENT_BUILD: Aplikasi tidak terotorisasi atau integritas konfigurasi tidak valid.'
    );
  }
  if (noWa) {
    const c = clientsMap.get(noWa);
    if (c?.is_blocked) {
      throw new Error(
        `CLIENT_BLOCKED: Akun client diblokir (${c.block_reason || 'Hubungi Admin Server'}).`
      );
    }
  }
}

function checkClientEmailPolicy(noWa: string | null, rawEmail: unknown): string {
  const email = normalizeClientEmail(rawEmail);
  if (email === null) {
    throw new Error('INVALID_CLIENT_EMAIL: Format alamat email tidak valid.');
  }
  if (!noWa || !email) return '';

  const c = clientsMap.get(noWa);
  if (c && c.client_email && c.client_email.toLowerCase() !== email) {
    throw new Error(
      'WA_BOUND_TO_OTHER_EMAIL: Nomor HP/WA ini sudah terikat dengan email lain. Gunakan email yang terdaftar atau hubungi Admin Server untuk reset email.'
    );
  }

  for (const [otherWa, otherClient] of clientsMap.entries()) {
    if (otherWa !== noWa && otherClient.client_email.toLowerCase() === email) {
      throw new Error(
        'EMAIL_ALREADY_BOUND: Email ini sudah terhubung dengan nomor HP/WA lain. Ketentuan: 1 Email hanya untuk 1 Nomor HP/WA.'
      );
    }
  }
  return email;
}

function bindClientEmailIfEmpty(noWa: string | null, rawEmail: unknown): string {
  if (!noWa) return '';
  const email = checkClientEmailPolicy(noWa, rawEmail);
  const c = clientsMap.get(noWa);
  if (!c) return '';
  if (!c.client_email && email) {
    c.client_email = email;
    c.email_bound_at = new Date().toISOString();
    c.updated_at = c.email_bound_at;
  }
  return c.client_email || '';
}

function refreshClientCycles(noWa: string): ClientRecord {
  const { ym, ymd } = getJakartaParts();
  let c = clientsMap.get(noWa);
  if (!c) {
    c = {
      no_wa: noWa,
      customer_name: '',
      customer_notes: '',
      coin_free: serverSettings.default_free_coins,
      coin_reguler: 0,
      coin_cadangan: serverSettings.default_cadangan_coins,
      cadangan_terpakai: 0,
      reguler_monthly_quota: 0,
      free_reset_month: ym,
      reguler_reset_month: ym,
      cadangan_reset_at: ymd,
      unlimited_until: null,
      stop_next_day: false,
      stop_triggered_date: null,
      used_coin_accumulator: 0,
      server_purchase_units: 0,
      is_blocked: false,
      block_reason: '',
      client_email: '',
      email_bound_at: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    clientsMap.set(noWa, c);
  }

  if (c.free_reset_month !== ym) {
    c.coin_free = serverSettings.default_free_coins;
    c.free_reset_month = ym;
    const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
    insertLog(noWa, 'RESET_BULANAN_FREE', serverSettings.default_free_coins, total, `CYCLE-${ym}`);
  }

  if (c.reguler_reset_month !== ym) {
    c.reguler_reset_month = ym;
    if (c.reguler_monthly_quota > 0) {
      c.coin_reguler += c.reguler_monthly_quota;
      if (c.cadangan_terpakai > 0) {
        const settle = Math.min(c.cadangan_terpakai, c.coin_reguler);
        c.coin_reguler -= settle;
        c.cadangan_terpakai -= settle;
        c.coin_cadangan = Math.min(serverSettings.default_cadangan_coins, c.coin_cadangan + settle);
        if (settle > 0) {
          const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
          insertLog(noWa, 'PELUNASAN_CADANGAN', -settle, total, `CYCLE-${ym}`);
        }
      }
    }
  }

  const nextQuarterYmd = addThreeMonthsYmd(c.cadangan_reset_at);
  if (ymd >= nextQuarterYmd) {
    c.coin_cadangan = serverSettings.default_cadangan_coins;
    c.cadangan_reset_at = ymd;
    const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
    insertLog(noWa, 'RESET_3BULAN_CADANGAN', serverSettings.default_cadangan_coins, total, `QTR-${ymd}`);
  }

  const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
  const isUnl = Boolean(c.unlimited_until && new Date(c.unlimited_until).getTime() > Date.now());
  if (total > 0 || isUnl) {
    c.stop_next_day = false;
    c.stop_triggered_date = null;
  }

  c.updated_at = new Date().toISOString();
  return c;
}

// ============================================================================
// REAL-TIME CLIENT SYNC SSE BROADCASTER (SANDBOX / CUSTOM SERVER)
// ============================================================================
interface ClientSyncEventBody {
  reason: string;
  event: 'ORDER_APPROVED' | 'BALANCE_UPDATED' | 'CONFIG_UPDATED';
  no_wa?: string;
  order_code?: string;
  package_name?: string;
  package_type?: 'COIN' | 'UNLIMITED' | 'NEGO';
  coin_amount?: number;
  duration_months?: number;
  settled_cadangan?: number;
  total_coins?: number;
  synced_at: string;
}

const clientSyncSubscribers = new Set<express.Response>();
const adminOrderSubscribers = new Set<express.Response>();

function emitClientSyncEvent(payload: ClientSyncEventBody): void {
  if (clientSyncSubscribers.size === 0) return;
  const serialized = `event: client-sync\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const res of clientSyncSubscribers) {
    try {
      res.write(serialized);
    } catch {
      clientSyncSubscribers.delete(res);
    }
  }
}

interface AdminOrderPushSignal {
  order_id: string;
  order_code: string;
  package_name: string;
  amount_idr: number;
  created_at: string;
}

function emitAdminOrderEvent(payload: AdminOrderPushSignal): void {
  if (adminOrderSubscribers.size === 0) return;
  const serialized = `event: new-order\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const res of adminOrderSubscribers) {
    try {
      res.write(serialized);
    } catch {
      adminOrderSubscribers.delete(res);
    }
  }
}

// ============================================================================
// SUPABASE RUNTIME CONNECTION & AUTOMATED DAILY KEEPALIVE PING
// ============================================================================
interface ServerSupabaseConfig {
  url: string;
  anonKey: string;
  projectRef: string;
  projectName: string;
  email: string;
  source: 'env' | 'runtime';
}

const envSupabaseUrl = (process.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const envSupabaseAnonKey = (process.env.VITE_SUPABASE_ANON_KEY || '').trim();
const SAFE_PROJECT_REF_REGEX = /^[a-z0-9-]{10,40}$/;

function extractProjectRefFromUrl(rawUrl: string): string {
  try {
    const host = new URL(rawUrl).hostname;
    const match = host.match(/^([a-z0-9-]+)\.supabase\./i);
    return match ? match[1] : '';
  } catch {
    return '';
  }
}

function isValidHttpSupabaseUrl(rawUrl: string): boolean {
  const cleaned = (rawUrl || '').trim().replace(/\/+$/, '');
  if (!cleaned.startsWith('https://')) return false;
  try {
    const parsed = new URL(cleaned);
    return parsed.protocol === 'https:' && parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

let runtimeSupabaseConfig: Omit<ServerSupabaseConfig, 'source'> | null = null;
const supabaseConnectSessions = new Map<
  string,
  { token: string; email: string; expiresAtMs: number }
>();

function pruneExpiredConnectSessions(): void {
  const now = Date.now();
  for (const [sid, sess] of supabaseConnectSessions.entries()) {
    if (sess.expiresAtMs <= now) {
      supabaseConnectSessions.delete(sid);
    }
  }
}

function getActiveServerSupabase(): ServerSupabaseConfig | null {
  if (
    runtimeSupabaseConfig &&
    isValidHttpSupabaseUrl(runtimeSupabaseConfig.url) &&
    runtimeSupabaseConfig.anonKey.length > 20
  ) {
    return { ...runtimeSupabaseConfig, source: 'runtime' };
  }
  if (isValidHttpSupabaseUrl(envSupabaseUrl) && envSupabaseAnonKey.length > 20) {
    return {
      url: envSupabaseUrl,
      anonKey: envSupabaseAnonKey,
      projectRef: extractProjectRefFromUrl(envSupabaseUrl),
      projectName: 'Supabase Environment (.env)',
      email: '',
      source: 'env',
    };
  }
  return null;
}

async function probeSupabaseDatabaseSchema(
  supabaseUrl: string,
  anonKey: string
): Promise<{
  reachable: boolean;
  schemaReady: boolean;
  detail: string;
  server_time_jakarta: string;
}> {
  const jakartaNow = getJakartaParts().full;
  const headers = {
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`,
    'Content-Type': 'application/json',
  };

  try {
    const pingRes = await fetch(`${supabaseUrl}/rest/v1/rpc/rpc_keepalive_ping`, {
      method: 'POST',
      headers,
      body: '{}',
    });

    if (pingRes.ok) {
      const pingJson = (await pingRes.json().catch(() => ({}))) as {
        server_time_jakarta?: string;
        active_packages?: number;
      };
      // Pastikan rpc_admin_login juga siap
      const loginProbe = await fetch(`${supabaseUrl}/rest/v1/rpc/rpc_admin_login`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ p_username: '', p_password: '' }),
      });
      const loginTxt = await loginProbe.text().catch(() => '');
      const loginMissing =
        loginProbe.status === 404 ||
        loginTxt.includes('PGRST202') ||
        loginTxt.includes('PGRST203') ||
        loginTxt.toLowerCase().includes('could not find the function') ||
        loginTxt.toLowerCase().includes('could not choose the best candidate function');

      if (loginMissing) {
        return {
          reachable: true,
          schemaReady: false,
          server_time_jakarta: pingJson.server_time_jakarta || jakartaNow,
          detail:
            'Koneksi Supabase tercapai, tetapi fungsi login admin (rpc_admin_login) belum terpasang atau ganda. Jalankan pemasangan skema otomatis.',
        };
      }

      return {
        reachable: true,
        schemaReady: true,
        server_time_jakarta: pingJson.server_time_jakarta || jakartaNow,
        detail: `Terhubung ke Supabase & skema database siap (${pingJson.active_packages ?? 0} paket aktif).`,
      };
    }

    const pingErrTxt = await pingRes.text().catch(() => '');
    const pkgRes = await fetch(`${supabaseUrl}/rest/v1/coin_packages?select=id&limit=1`, {
      method: 'GET',
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
    });

    if (pkgRes.ok) {
      const loginProbe = await fetch(`${supabaseUrl}/rest/v1/rpc/rpc_admin_login`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ p_username: '', p_password: '' }),
      });
      const loginTxt = await loginProbe.text().catch(() => '');
      const loginReady =
        loginProbe.ok ||
        loginTxt.includes('INVALID_CREDENTIALS') ||
        loginProbe.status === 400;

      return {
        reachable: true,
        schemaReady: loginReady && !loginTxt.includes('PGRST202'),
        server_time_jakarta: jakartaNow,
        detail:
          loginReady && !loginTxt.includes('PGRST202')
            ? 'Terhubung ke tabel coin_packages & RPC Supabase siap.'
            : 'Tabel ditemukan, tetapi sebagian RPC belum lengkap. Disarankan pasang ulang schema.sql.',
      };
    }

    const pkgErrTxt = await pkgRes.text().catch(() => '');
    const missingSchema =
      pkgRes.status === 404 ||
      pkgErrTxt.includes('42P01') ||
      pkgErrTxt.includes('PGRST205') ||
      pingErrTxt.includes('PGRST202') ||
      pkgErrTxt.toLowerCase().includes('does not exist') ||
      pkgErrTxt.toLowerCase().includes('could not find the table');

    if (missingSchema) {
      return {
        reachable: true,
        schemaReady: false,
        server_time_jakarta: jakartaNow,
        detail:
          'Project Supabase terhubung, tetapi tabel & RPC Server Koin belum dipasang. Klik Pasang Skema Database Otomatis.',
      };
    }

    if (pkgRes.status === 401 || pkgRes.status === 403 || pingRes.status === 401) {
      return {
        reachable: false,
        schemaReady: false,
        server_time_jakarta: jakartaNow,
        detail: 'Anon Key Supabase tidak valid atau ditolak project target.',
      };
    }

    return {
      reachable: false,
      schemaReady: false,
      server_time_jakarta: jakartaNow,
      detail: `Database Supabase merespons HTTP ${pkgRes.status}. Pastikan project aktif dan tidak paused.`,
    };
  } catch (err) {
    return {
      reachable: false,
      schemaReady: false,
      server_time_jakarta: jakartaNow,
      detail: err instanceof Error ? err.message : 'Gagal menghubungi server Supabase.',
    };
  }
}

let lastSupabasePingStatus: {
  ok: boolean;
  checked_at: string;
  server_time_jakarta?: string;
  detail: string;
} | null = null;

async function pingSupabaseKeepalive(): Promise<{
  ok: boolean;
  checked_at: string;
  server_time_jakarta: string;
  detail: string;
}> {
  const checkedAt = new Date().toISOString();
  const jakartaNow = getJakartaParts().full;
  const active = getActiveServerSupabase();

  if (!active) {
    lastSupabasePingStatus = {
      ok: true,
      checked_at: checkedAt,
      server_time_jakarta: jakartaNow,
      detail: 'Mode Sandbox Express aktif (Supabase belum dihubungkan).',
    };
    return {
      ok: true,
      checked_at: checkedAt,
      server_time_jakarta: jakartaNow,
      detail: lastSupabasePingStatus.detail,
    };
  }

  const probe = await probeSupabaseDatabaseSchema(active.url, active.anonKey);
  lastSupabasePingStatus = {
    ok: probe.reachable,
    checked_at: checkedAt,
    server_time_jakarta: probe.server_time_jakarta || jakartaNow,
    detail: probe.detail,
  };
  return {
    ok: probe.reachable,
    checked_at: checkedAt,
    server_time_jakarta: probe.server_time_jakarta || jakartaNow,
    detail: probe.detail,
  };
}

function isAllowedCorsOrigin(origin: string | undefined, req: express.Request): boolean {
  if (!origin) return false;
  if (
    origin === 'https://localhost' ||
    origin === 'http://localhost' ||
    origin === 'capacitor://localhost'
  ) {
    return true;
  }
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) {
    return true;
  }

  const appUrlRaw = (process.env.APP_URL || '').trim();
  if (appUrlRaw) {
    try {
      const appOrigin = new URL(appUrlRaw).origin;
      if (origin === appOrigin) return true;
    } catch {
      // Abaikan APP_URL invalid
    }
  }

  const fwdHost = req.headers['x-forwarded-host'];
  const hostHeader = typeof fwdHost === 'string' ? fwdHost : req.headers.host;
  if (hostHeader) {
    const firstHost = hostHeader.split(',')[0].trim();
    if (origin === `https://${firstHost}` || origin === `http://${firstHost}`) {
      return true;
    }
  }

  return false;
}

const ALLOWED_RPC_NAMES = new Set([
  'rpc_keepalive_ping',
  'rpc_public_get_packages',
  'rpc_client_get_status',
  'rpc_client_consume_coins',
  'rpc_client_create_order',
  'rpc_client_get_logs',
  'rpc_admin_login',
  'rpc_admin_change_credentials',
  'rpc_admin_get_overview',
  'rpc_admin_get_dashboard',
  'rpc_admin_get_orders',
  'rpc_admin_approve_order',
  'rpc_admin_reject_order',
  'rpc_admin_expire_stale_orders',
  'rpc_admin_toggle_kill_switch',
  'rpc_admin_update_settings',
  'rpc_admin_manage_package',
  'rpc_admin_set_client_access',
  'rpc_admin_toggle_client_block',
  'rpc_admin_reset_client_email',
  'rpc_admin_get_customers',
  'rpc_admin_upsert_customer',
  'rpc_admin_delete_customer',
  'rpc_admin_prune_inactive_customers',
  'rpc_admin_adjust_customer_coins',
  'rpc_admin_set_customer_unlimited',
  'rpc_admin_get_customer_detail',
]);

// ============================================================================
// EXPRESS APP & VITE SETUP
// ============================================================================
async function startServer() {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  // CORS allowlist khusus /api untuk WebView Android APK (https://localhost / capacitor://localhost) & host resmi
  app.use('/api', (req, res, next) => {
    const origin = req.headers.origin;
    if (origin && isAllowedCorsOrigin(origin, req)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }
    if (req.method === 'OPTIONS') {
      return res.sendStatus(204);
    }
    return next();
  });

  app.get('/api/health', (_req, res) => {
    const active = getActiveServerSupabase();
    res.json({
      ok: true,
      mode: active ? 'supabase-configured' : 'sandbox',
      supabase_url: active?.url || '',
      supabase_source: active?.source || 'none',
      server_time_jakarta: getJakartaParts().full,
      last_supabase_ping: lastSupabasePingStatus,
    });
  });

  app.get('/api/ping-supabase', async (_req, res) => {
    const result = await pingSupabaseKeepalive();
    return res.status(result.ok ? 200 : 502).json(result);
  });

  app.get('/api/supabase/public-config', (_req, res) => {
    const active = getActiveServerSupabase();
    if (!active) {
      return res.json({
        configured: false,
        source: 'none',
        supabaseUrl: '',
        supabaseAnonKey: '',
        projectRef: '',
        projectName: '',
        email: '',
      });
    }
    return res.json({
      configured: true,
      source: active.source,
      supabaseUrl: active.url,
      supabaseAnonKey: active.anonKey,
      projectRef: active.projectRef,
      projectName: active.projectName,
      email: active.email,
    });
  });

  app.get('/api/supabase/status', async (req, res) => {
    const active = getActiveServerSupabase();
    if (!active) {
      return res.json({
        connected: false,
        source: 'none',
        supabaseUrl: '',
        projectRef: '',
        projectName: '',
        email: '',
        reachable: false,
        schemaReady: false,
        detail: 'Belum terhubung ke proyek Supabase. Hubungkan akun Supabase terlebih dahulu.',
      });
    }

    const shouldProbe = req.query.check !== '0';
    if (!shouldProbe) {
      return res.json({
        connected: true,
        source: active.source,
        supabaseUrl: active.url,
        projectRef: active.projectRef,
        projectName: active.projectName,
        email: active.email,
        reachable: true,
        schemaReady: true,
        detail: 'Konfigurasi Supabase aktif pada server.',
      });
    }

    const probe = await probeSupabaseDatabaseSchema(active.url, active.anonKey);
    return res.json({
      connected: probe.reachable,
      source: active.source,
      supabaseUrl: active.url,
      projectRef: active.projectRef,
      projectName: active.projectName,
      email: active.email,
      reachable: probe.reachable,
      schemaReady: probe.schemaReady,
      server_time_jakarta: probe.server_time_jakarta,
      detail: probe.detail,
    });
  });

  app.post('/api/supabase/connect-token', async (req, res) => {
    pruneExpiredConnectSessions();
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const rawToken = typeof req.body?.accessToken === 'string' ? req.body.accessToken.trim() : '';

    if (rawToken.length < 16) {
      return res.status(400).json({
        error:
          'Token Akun Supabase belum valid. Salin Personal Access Token (diawali sbp_...) dari halaman Account Tokens Supabase.',
      });
    }

    try {
      const apiRes = await fetch('https://api.supabase.com/v1/projects', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${rawToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!apiRes.ok) {
        const errBody = await apiRes.text().catch(() => '');
        if (apiRes.status === 401 || apiRes.status === 403) {
          return res.status(400).json({
            error:
              'Token Akun Supabase tidak valid atau sudah kedaluwarsa. Pastikan Anda membuat/menyalin Access Token (sbp_...) dari akun email yang benar.',
          });
        }
        return res.status(400).json({
          error: `Gagal memverifikasi token ke Supabase (HTTP ${apiRes.status}): ${errBody.slice(0, 180)}`,
        });
      }

      const rawProjects = (await apiRes.json().catch(() => [])) as Array<{
        id?: string;
        ref?: string;
        name?: string;
        organization_id?: string;
        region?: string;
        status?: string;
        created_at?: string;
      }>;

      const projects = Array.isArray(rawProjects)
        ? rawProjects
            .map((p) => ({
              ref: String(p.id || p.ref || '').trim(),
              name: String(p.name || p.id || 'Proyek Supabase').trim(),
              region: String(p.region || '-'),
              status: String(p.status || 'UNKNOWN'),
              created_at: String(p.created_at || ''),
            }))
            .filter((p) => SAFE_PROJECT_REF_REGEX.test(p.ref))
        : [];

      const connectSessionId = crypto.randomBytes(24).toString('hex');
      supabaseConnectSessions.set(connectSessionId, {
        token: rawToken,
        email: rawEmail,
        expiresAtMs: Date.now() + 15 * 60 * 1000,
      });

      return res.json({
        ok: true,
        connectSessionId,
        email: rawEmail,
        projects,
      });
    } catch (err) {
      return res.status(502).json({
        error:
          err instanceof Error
            ? `Gagal menghubungi API Supabase: ${err.message}`
            : 'Gagal menghubungi server API Supabase.',
      });
    }
  });

  app.post('/api/supabase/select-project', async (req, res) => {
    pruneExpiredConnectSessions();
    const connectSessionId =
      typeof req.body?.connectSessionId === 'string' ? req.body.connectSessionId.trim() : '';
    const projectRef = typeof req.body?.projectRef === 'string' ? req.body.projectRef.trim() : '';
    const projectName =
      typeof req.body?.projectName === 'string' ? req.body.projectName.trim() : projectRef;

    if (!SAFE_PROJECT_REF_REGEX.test(projectRef)) {
      return res.status(400).json({ error: 'Referensi proyek Supabase tidak valid.' });
    }

    const sess = supabaseConnectSessions.get(connectSessionId);
    if (!sess || sess.expiresAtMs <= Date.now()) {
      return res.status(401).json({
        error: 'Sesi token Supabase sudah berakhir. Silakan tempel ulang token Supabase Anda.',
      });
    }

    try {
      const keysRes = await fetch(
        `https://api.supabase.com/v1/projects/${encodeURIComponent(projectRef)}/api-keys`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${sess.token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!keysRes.ok) {
        return res.status(400).json({
          error: `Gagal mengambil kunci API publik proyek (${projectRef}): HTTP ${keysRes.status}.`,
        });
      }

      const keysList = (await keysRes.json().catch(() => [])) as Array<{
        name?: string;
        type?: string;
        api_key?: string;
      }>;

      const publicKeyEntry = Array.isArray(keysList)
        ? keysList.find((k) => k.name === 'anon') ||
          keysList.find((k) => k.type === 'publishable')
        : undefined;

      const anonKey = (publicKeyEntry?.api_key || '').trim();
      if (!anonKey || anonKey.length < 20) {
        return res.status(400).json({
          error:
            'Proyek ini belum memiliki anon/publishable key aktif. Pastikan status proyek di Supabase sudah ACTIVE.',
        });
      }

      const supabaseUrl = `https://${projectRef}.supabase.co`;
      runtimeSupabaseConfig = {
        url: supabaseUrl,
        anonKey,
        projectRef,
        projectName: projectName || projectRef,
        email: sess.email,
      };

      const probe = await probeSupabaseDatabaseSchema(supabaseUrl, anonKey);
      lastSupabasePingStatus = {
        ok: probe.reachable,
        checked_at: new Date().toISOString(),
        server_time_jakarta: probe.server_time_jakarta,
        detail: probe.detail,
      };

      return res.json({
        ok: true,
        connected: probe.reachable,
        supabaseUrl,
        supabaseAnonKey: anonKey,
        projectRef,
        projectName: runtimeSupabaseConfig.projectName,
        email: sess.email,
        reachable: probe.reachable,
        schemaReady: probe.schemaReady,
        server_time_jakarta: probe.server_time_jakarta,
        detail: probe.detail,
      });
    } catch (err) {
      return res.status(502).json({
        error:
          err instanceof Error
            ? `Gagal menghubungkan proyek Supabase: ${err.message}`
            : 'Gagal menghubungkan proyek Supabase.',
      });
    }
  });

  app.post('/api/supabase/init-schema', async (req, res) => {
    pruneExpiredConnectSessions();
    const connectSessionId =
      typeof req.body?.connectSessionId === 'string' ? req.body.connectSessionId.trim() : '';
    const projectRef = typeof req.body?.projectRef === 'string' ? req.body.projectRef.trim() : '';

    if (!SAFE_PROJECT_REF_REGEX.test(projectRef)) {
      return res.status(400).json({ error: 'Referensi proyek Supabase tidak valid.' });
    }

    const sess = supabaseConnectSessions.get(connectSessionId);
    if (!sess || sess.expiresAtMs <= Date.now()) {
      return res.status(401).json({
        error: 'Sesi token Supabase sudah berakhir. Tempel ulang token Supabase lalu coba lagi.',
      });
    }

    const schemaPath = path.resolve(process.cwd(), 'supabase/schema.sql');
    if (!fs.existsSync(schemaPath)) {
      return res.status(500).json({ error: 'Berkas supabase/schema.sql tidak ditemukan di server.' });
    }

    try {
      const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
      const sqlRes = await fetch(
        `https://api.supabase.com/v1/projects/${encodeURIComponent(projectRef)}/database/query`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${sess.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query: schemaSql }),
        }
      );

      const sqlBodyText = await sqlRes.text().catch(() => '');
      if (!sqlRes.ok) {
        return res.status(400).json({
          error: `Gagal memasang skema SQL ke database (HTTP ${sqlRes.status}): ${sqlBodyText.slice(0, 260)}`,
        });
      }

      // Tunggu sebentar agar PostgREST memuat ulang cache skema setelah NOTIFY pgrst
      const active = getActiveServerSupabase();
      const targetUrl =
        active && active.projectRef === projectRef
          ? active.url
          : `https://${projectRef}.supabase.co`;
      const targetKey = active && active.projectRef === projectRef ? active.anonKey : '';

      if (targetKey) {
        let probe = await probeSupabaseDatabaseSchema(targetUrl, targetKey);
        for (let attempt = 0; attempt < 2 && !probe.schemaReady; attempt++) {
          await new Promise((r) => setTimeout(r, 1200));
          probe = await probeSupabaseDatabaseSchema(targetUrl, targetKey);
        }
        return res.json({
          ok: probe.reachable,
          schemaReady: probe.schemaReady,
          detail: probe.schemaReady
            ? 'Skema database (tabel, RLS, realtime, dan fungsi RPC) berhasil dipasang dan terhubung penuh!'
            : `Skema SQL selesai dikirim. ${probe.detail}`,
        });
      }

      return res.json({
        ok: true,
        schemaReady: true,
        detail: 'Skema database supabase/schema.sql berhasil dijalankan pada proyek Supabase.',
      });
    } catch (err) {
      return res.status(502).json({
        error:
          err instanceof Error
            ? `Gagal mengirim skema SQL ke Supabase: ${err.message}`
            : 'Gagal menjalankan skema SQL pada proyek Supabase.',
      });
    }
  });

  app.post('/api/supabase/verify-connection', async (req, res) => {
    const manualUrl =
      typeof req.body?.supabaseUrl === 'string'
        ? req.body.supabaseUrl.trim().replace(/\/+$/, '')
        : '';
    const manualKey =
      typeof req.body?.supabaseAnonKey === 'string' ? req.body.supabaseAnonKey.trim() : '';
    const manualName =
      typeof req.body?.projectName === 'string' ? req.body.projectName.trim() : '';
    const manualEmail =
      typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';

    let targetUrl = '';
    let targetKey = '';
    let saveOnSuccess = false;

    if (manualUrl || manualKey) {
      if (!isValidHttpSupabaseUrl(manualUrl) || manualKey.length <= 20) {
        return res.status(400).json({
          error:
            'URL Supabase harus diawali https:// dan Anon Key publik wajib diisi lengkap.',
        });
      }
      targetUrl = manualUrl;
      targetKey = manualKey;
      saveOnSuccess = true;
    } else {
      const active = getActiveServerSupabase();
      if (!active) {
        return res.status(400).json({
          error: 'Belum ada konfigurasi Supabase yang terpasang untuk diverifikasi.',
        });
      }
      targetUrl = active.url;
      targetKey = active.anonKey;
    }

    const probe = await probeSupabaseDatabaseSchema(targetUrl, targetKey);
    if (saveOnSuccess && probe.reachable) {
      runtimeSupabaseConfig = {
        url: targetUrl,
        anonKey: targetKey,
        projectRef: extractProjectRefFromUrl(targetUrl),
        projectName: manualName || extractProjectRefFromUrl(targetUrl) || 'Proyek Supabase',
        email: manualEmail,
      };
    }

    return res.status(probe.reachable ? 200 : 400).json({
      ok: probe.reachable,
      reachable: probe.reachable,
      schemaReady: probe.schemaReady,
      supabaseUrl: targetUrl,
      supabaseAnonKey: saveOnSuccess && probe.reachable ? targetKey : undefined,
      projectRef: extractProjectRefFromUrl(targetUrl),
      server_time_jakarta: probe.server_time_jakarta,
      detail: probe.detail,
    });
  });

  app.post('/api/supabase/disconnect', (req, res) => {
    const connectSessionId =
      typeof req.body?.connectSessionId === 'string' ? req.body.connectSessionId.trim() : '';
    if (connectSessionId) {
      supabaseConnectSessions.delete(connectSessionId);
    }
    runtimeSupabaseConfig = null;
    return res.json({ ok: true });
  });

  app.get('/api/events/client-sync', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();
    res.write(': connected\n\n');

    clientSyncSubscribers.add(res);
    const keepalive = setInterval(() => {
      try {
        res.write(': ping\n\n');
      } catch {
        clearInterval(keepalive);
        clientSyncSubscribers.delete(res);
      }
    }, 25000);

    req.on('close', () => {
      clearInterval(keepalive);
      clientSyncSubscribers.delete(res);
    });
  });

  app.get('/api/events/admin-orders', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();
    res.write(': connected\n\n');

    adminOrderSubscribers.add(res);
    const keepalive = setInterval(() => {
      try {
        res.write(': ping\n\n');
      } catch {
        clearInterval(keepalive);
        adminOrderSubscribers.delete(res);
      }
    }, 25000);

    req.on('close', () => {
      clearInterval(keepalive);
      adminOrderSubscribers.delete(res);
    });
  });

  app.post('/api/rpc/:fnName', async (req, res) => {
    const fnName = String(req.params.fnName || '');
    if (!ALLOWED_RPC_NAMES.has(fnName)) {
      return res.status(404).json({ error: `RPC tidak dikenal: ${fnName}` });
    }

    const body = req.body && typeof req.body === 'object' ? { ...req.body } : {};
    const activeSupabase = getActiveServerSupabase();

    if (activeSupabase) {
      try {
        if (fnName === 'rpc_public_get_packages') {
          const pkgRes = await fetch(
            `${activeSupabase.url}/rest/v1/coin_packages?select=id,name,package_type,coin_amount,duration_months,price_idr,service_fee_percent,tax_percent,discount_percent,promo_active,promo_poster_url,promo_interval_minutes,description,qr_code_url,is_active,sort_order&is_active=eq.true&order=sort_order.asc`,
            {
              method: 'GET',
              headers: {
                apikey: activeSupabase.anonKey,
                Authorization: `Bearer ${activeSupabase.anonKey}`,
              },
            }
          );
          const txt = await pkgRes.text().catch(() => '[]');
          const parsed = txt ? JSON.parse(txt) : [];
          if (!pkgRes.ok) {
            const errMsg =
              (parsed as { message?: string })?.message ||
              `Gagal mengambil paket dari Supabase (HTTP ${pkgRes.status}).`;
            return res.status(400).json({ error: errMsg });
          }
          return res.json(Array.isArray(parsed) ? parsed : []);
        }

        const authHeader = req.headers.authorization;
        if (
          fnName.startsWith('rpc_admin_') &&
          fnName !== 'rpc_admin_login' &&
          !body.p_admin_token
        ) {
          body.p_admin_token =
            authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
        }

        const rpcRes = await fetch(`${activeSupabase.url}/rest/v1/rpc/${fnName}`, {
          method: 'POST',
          headers: {
            apikey: activeSupabase.anonKey,
            Authorization: `Bearer ${activeSupabase.anonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(body),
        });

        const rawText = await rpcRes.text().catch(() => '');
        let parsed: unknown = {};
        if (rawText.trim()) {
          try {
            parsed = JSON.parse(rawText);
          } catch {
            parsed = { message: rawText };
          }
        }

        if (!rpcRes.ok) {
          const errObj =
            parsed && typeof parsed === 'object'
              ? (parsed as { message?: string; code?: string; hint?: string })
              : {};
          const rawMessage = errObj.message || `Permintaan database gagal (${rpcRes.status}).`;

          if (fnName === 'rpc_keepalive_ping' && errObj.code === 'PGRST202') {
            const fallbackPing = await pingSupabaseKeepalive();
            return res.json({
              ok: fallbackPing.ok,
              mode: 'supabase',
              server_time_jakarta: fallbackPing.server_time_jakarta,
              detail: fallbackPing.detail,
            });
          }

          const isOverloadedOrMissingRpc =
            errObj.code === 'PGRST202' ||
            errObj.code === 'PGRST203' ||
            rawMessage.toLowerCase().includes('could not find the function') ||
            rawMessage.toLowerCase().includes('could not choose the best candidate function');

          const finalMsg = isOverloadedOrMissingRpc
            ? `SCHEMA_NOT_READY: Fungsi ${fnName} belum tersedia atau ganda di Supabase. Jalankan ulang pemasangan skema database (supabase/schema.sql).`
            : rawMessage;
          const httpStatus = finalMsg.includes('UNAUTHORIZED_ADMIN_SESSION') ? 401 : 400;
          return res.status(httpStatus).json({ error: finalMsg });
        }

        // Teruskan sinyal realtime SSE lokal jika mutasi penting dipanggil lewat /api/rpc
        if (fnName === 'rpc_admin_approve_order' && parsed && typeof parsed === 'object') {
          const appData = parsed as Partial<ClientSyncEventBody>;
          emitClientSyncEvent({
            reason: 'order-approved',
            event: 'ORDER_APPROVED',
            no_wa: appData.no_wa,
            order_code: appData.order_code,
            package_name: appData.package_name,
            package_type: appData.package_type,
            coin_amount: appData.coin_amount,
            duration_months: appData.duration_months,
            settled_cadangan: appData.settled_cadangan,
            total_coins: appData.total_coins,
            synced_at: new Date().toISOString(),
          });
        } else if (fnName === 'rpc_client_create_order' && parsed && typeof parsed === 'object') {
          const ordPayload = (parsed as { order?: OrderRecord }).order;
          if (ordPayload) {
            emitAdminOrderEvent({
              order_id: ordPayload.id,
              order_code: ordPayload.order_code,
              package_name: ordPayload.package_name,
              amount_idr: ordPayload.amount_idr,
              created_at: ordPayload.created_at || new Date().toISOString(),
            });
          }
        }

        return res.json(parsed);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Gagal menghubungi server Supabase.';
        return res.status(502).json({ error: `SERVER_UNREACHABLE: ${msg}` });
      }
    }

    try {
      switch (fnName) {
        case 'rpc_keepalive_ping': {
          const pingRes = await pingSupabaseKeepalive();
          return res.json({
            ok: pingRes.ok,
            mode: getActiveServerSupabase() ? 'supabase' : 'sandbox',
            server_time_jakarta: pingRes.server_time_jakarta,
            active_packages: coinPackages.filter((p) => p.is_active).length,
            total_clients: clientsMap.size,
            detail: pingRes.detail,
          });
        }
        case 'rpc_public_get_packages': {
          return res.json(
            coinPackages
              .filter((p) => p.is_active)
              .sort((a, b) => a.sort_order - b.sort_order)
          );
        }

        case 'rpc_client_get_status': {
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08 (10-14 digit).');
          checkClientIntegrity(wa, body.p_app_signature);
          checkClientEmailPolicy(wa, body.p_email);
          expireStaleOrders(wa);
          const c = refreshClientCycles(wa);
          const boundEmail = bindClientEmailIfEmpty(wa, body.p_email);
          const { ymd, full } = getJakartaParts();
          const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
          const isUnl = Boolean(c.unlimited_until && new Date(c.unlimited_until).getTime() > Date.now());
          const blockedNextDay = Boolean(
            c.stop_next_day && c.stop_triggered_date && ymd > c.stop_triggered_date && !isUnl && total <= 0
          );

          const recentOrders = ordersList.filter((o) => o.no_wa === wa).slice(0, 5);

          return res.json({
            client: {
              no_wa: c.no_wa,
              customer_name: c.customer_name,
              client_email: boundEmail,
              email_bound: Boolean(boundEmail),
              bebas_device: true,
              coin_free: c.coin_free,
              coin_reguler: c.coin_reguler,
              coin_cadangan: c.coin_cadangan,
              total_coins: total,
              cadangan_terpakai: c.cadangan_terpakai,
              unlimited_until: c.unlimited_until,
              is_unlimited: isUnl,
              stop_next_day: c.stop_next_day,
              stop_triggered_date: c.stop_triggered_date,
              is_blocked_next_day: blockedNextDay,
              low_coin_warning: !isUnl && total <= 15,
              used_coin_accumulator: c.used_coin_accumulator,
              server_purchase_units: c.server_purchase_units,
              free_reset_month: c.free_reset_month,
              cadangan_reset_at: c.cadangan_reset_at,
              maintenance_mode: serverSettings.maintenance_mode,
            },
            maintenance_mode: serverSettings.maintenance_mode,
            payment_info: {
              admin_wa: serverSettings.admin_wa,
              bank_name: serverSettings.bank_name,
              bank_account_no: serverSettings.bank_account_no,
              bank_account_name: serverSettings.bank_account_name,
              qr_code_url: serverSettings.qr_code_url,
              default_free_coins: serverSettings.default_free_coins,
              default_cadangan_coins: serverSettings.default_cadangan_coins,
              config_updated_at: serverSettings.updated_at,
            },
            recent_orders: recentOrders,
            server_time_jakarta: full,
          });
        }

        case 'rpc_client_consume_coins': {
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.');
          const action = body.p_action_type;
          const cost = action === 'TRANSAKSI' ? 1 : action === 'EKSPOR' ? 50 : 0;
          if (!cost) throw new Error('INVALID_ACTION_TYPE: Gunakan TRANSAKSI atau EKSPOR.');

          checkClientIntegrity(wa, body.p_app_signature);
          checkClientEmailPolicy(wa, body.p_email);
          const c = refreshClientCycles(wa);
          bindClientEmailIfEmpty(wa, body.p_email);
          const { ymd } = getJakartaParts();
          const isUnl = Boolean(c.unlimited_until && new Date(c.unlimited_until).getTime() > Date.now());
          const totalBefore = c.coin_free + c.coin_reguler + c.coin_cadangan;

          // Jika Maintenance Mode aktif: transaksi client dibebaskan tanpa mengganggu operasional client
          if (serverSettings.maintenance_mode) {
            c.updated_at = new Date().toISOString();
            insertLog(wa, `MAINTENANCE_FREE_${action}`, 0, totalBefore, body.p_ref_code || action);
            return res.json({
              success: true,
              cost: 0,
              maintenance_free: true,
              is_unlimited: isUnl,
              total_coins: totalBefore,
              added_server_units: 0,
              server_purchase_units: c.server_purchase_units,
            });
          }

          if (c.stop_next_day && c.stop_triggered_date && ymd > c.stop_triggered_date && !isUnl && totalBefore < cost) {
            throw new Error(
              'NEXT_DAY_STOPPED: Transaksi dihentikan mulai hari berikutnya karena saldo coin habis. Silakan beli paket coin.'
            );
          }

          const newAcc = c.used_coin_accumulator + cost;
          const addedUnits = Math.floor(newAcc / 3);
          c.used_coin_accumulator = newAcc % 3;
          c.server_purchase_units += addedUnits;

          if (isUnl) {
            c.updated_at = new Date().toISOString();
            insertLog(wa, `UNLIMITED_${action}`, 0, totalBefore, body.p_ref_code || action);
            return res.json({
              success: true,
              cost: 0,
              is_unlimited: true,
              total_coins: totalBefore,
              added_server_units: addedUnits,
              server_purchase_units: c.server_purchase_units,
            });
          }

          if (totalBefore < cost) {
            c.stop_next_day = true;
            c.stop_triggered_date = c.stop_triggered_date || ymd;
            c.updated_at = new Date().toISOString();
            throw new Error(
              `INSUFFICIENT_COINS: Saldo coin tidak mencukupi (butuh ${cost}, sisa ${totalBefore}). Transaksi akan dihentikan mulai hari berikutnya bila saldo belum diisi.`
            );
          }

          let rem = cost;
          let takeFree = 0;
          let takeReg = 0;
          let takeCad = 0;

          if (c.coin_free > 0 && rem > 0) {
            takeFree = Math.min(c.coin_free, rem);
            c.coin_free -= takeFree;
            rem -= takeFree;
          }
          if (c.coin_reguler > 0 && rem > 0) {
            takeReg = Math.min(c.coin_reguler, rem);
            c.coin_reguler -= takeReg;
            rem -= takeReg;
          }
          if (c.coin_cadangan > 0 && rem > 0) {
            takeCad = Math.min(c.coin_cadangan, rem);
            c.coin_cadangan -= takeCad;
            c.cadangan_terpakai += takeCad;
            rem -= takeCad;
          }

          const totalAfter = c.coin_free + c.coin_reguler + c.coin_cadangan;
          if (totalAfter === 0) {
            c.stop_next_day = true;
            c.stop_triggered_date = c.stop_triggered_date || ymd;
          }
          c.updated_at = new Date().toISOString();

          insertLog(wa, action, -cost, totalAfter, body.p_ref_code || action);

          return res.json({
            success: true,
            cost,
            deducted_free: takeFree,
            deducted_reguler: takeReg,
            deducted_cadangan: takeCad,
            coin_free: c.coin_free,
            coin_reguler: c.coin_reguler,
            coin_cadangan: c.coin_cadangan,
            cadangan_terpakai: c.cadangan_terpakai,
            total_coins: totalAfter,
            low_coin_warning: totalAfter <= 15,
            stop_next_day: c.stop_next_day,
            added_server_units: addedUnits,
            server_purchase_units: c.server_purchase_units,
          });
        }

        case 'rpc_client_create_order': {
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.');
          checkClientIntegrity(wa, body.p_app_signature);
          checkClientEmailPolicy(wa, body.p_email);
          refreshClientCycles(wa);
          bindClientEmailIfEmpty(wa, body.p_email);

          const pkg = coinPackages.find((p) => p.id === body.p_package_id && p.is_active);
          if (!pkg) throw new Error('PACKAGE_NOT_FOUND: Paket tidak ditemukan atau nonaktif.');

          const finalAmountIdr = computePackageFinalPrice(pkg);
          const effectiveQr = pkg.qr_code_url || serverSettings.qr_code_url;
          const { ymdCompact } = getJakartaParts();
          const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
          const orderCode = `ORD-${ymdCompact}-${rand}`;
          const newOrder: OrderRecord = {
            id: crypto.randomUUID(),
            order_code: orderCode,
            no_wa: wa,
            package_id: pkg.id,
            package_name: pkg.name,
            package_type: pkg.package_type,
            coin_amount: pkg.coin_amount,
            duration_months: pkg.duration_months,
            amount_idr: finalAmountIdr,
            qr_code_url: effectiveQr,
            status: 'PENDING',
            expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            processed_at: null,
            processed_by: null,
            notes: '',
            created_at: new Date().toISOString(),
          };
          ordersList.unshift(newOrder);
          emitAdminOrderEvent({
            order_id: newOrder.id,
            order_code: newOrder.order_code,
            package_name: newOrder.package_name,
            amount_idr: newOrder.amount_idr,
            created_at: newOrder.created_at,
          });

          return res.json({
            order: newOrder,
            payment_info: {
              admin_wa: serverSettings.admin_wa,
              bank_name: serverSettings.bank_name,
              bank_account_no: serverSettings.bank_account_no,
              bank_account_name: serverSettings.bank_account_name,
              qr_code_url: effectiveQr,
            },
          });
        }

        case 'rpc_client_get_logs': {
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER');
          checkClientIntegrity(wa, body.p_app_signature);
          checkClientEmailPolicy(wa, body.p_email);
          bindClientEmailIfEmpty(wa, body.p_email);
          const limit = Math.min(Math.max(Number(body.p_limit) || 20, 1), 50);
          const offset = Math.max(Number(body.p_offset) || 0, 0);
          const filtered = logsList.filter((l) => l.no_wa === wa).slice(offset, offset + limit);
          return res.json(filtered);
        }

        case 'rpc_admin_login': {
          const uname = String(body.p_username || '').trim();
          const pwd = String(body.p_password || '');

          if (uname === adminCred.username && verifyPasswordScrypt(pwd, adminCred.passwordHash)) {
            const rawToken = crypto.randomBytes(32).toString('hex');
            const expiresAtMs = Date.now() + 365 * 24 * 60 * 60 * 1000;
            adminSessions.set(sha256(rawToken), {
              username: adminCred.username,
              expiresAtMs,
            });
            return res.json({
              token: rawToken,
              username: adminCred.username,
              expires_at: new Date(expiresAtMs).toISOString(),
            });
          }
          throw new Error('INVALID_CREDENTIALS: Username atau password salah.');
        }

        case 'rpc_admin_change_credentials': {
          verifyAdminBearer(req.headers.authorization);
          const oldPwd = String(body.p_old_password || '');
          const newUser = String(body.p_new_username || '').trim();
          const newPwd = String(body.p_new_password || '');

          if (!verifyPasswordScrypt(oldPwd, adminCred.passwordHash)) {
            throw new Error('INVALID_OLD_PASSWORD: Password lama tidak sesuai.');
          }
          if (newUser.length < 3 || newPwd.length < 6) {
            throw new Error(
              'WEAK_CREDENTIALS: Username minimal 3 karakter dan password minimal 6 karakter.'
            );
          }

          adminCred.username = newUser;
          adminCred.passwordHash = hashPasswordScrypt(newPwd);
          return res.json({ success: true, username: newUser });
        }

        case 'rpc_admin_get_overview': {
          verifyAdminBearer(req.headers.authorization);
          expireStaleOrders();
          const pendingCount = ordersList.filter((o) => o.status === 'PENDING').length;
          let totalUnits = 0;
          const clients = Array.from(clientsMap.values())
            .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
            .slice(0, 20);
          for (const c of clientsMap.values()) totalUnits += c.server_purchase_units;

          return res.json({
            pending_count: pendingCount,
            total_server_purchase_units: totalUnits,
            settings: serverSettings,
            packages: [...coinPackages].sort((a, b) => a.sort_order - b.sort_order),
            clients,
          });
        }

        case 'rpc_admin_get_dashboard': {
          verifyAdminBearer(req.headers.authorization);
          expireStaleOrders();
          const includeLists = Boolean(body.p_include_lists);

          const allClients = Array.from(clientsMap.values()).sort((a, b) =>
            b.updated_at.localeCompare(a.updated_at)
          );
          const nowMs = Date.now();

          const activeCustomers = allClients.filter((c) => !c.is_blocked && !c.stop_next_day).length;
          const activeUnlimited = allClients.filter(
            (c) => c.unlimited_until && new Date(c.unlimited_until).getTime() > nowMs
          ).length;
          const lowCoinCount = allClients.filter((c) => {
            const isUnl = c.unlimited_until && new Date(c.unlimited_until).getTime() > nowMs;
            return !isUnl && c.coin_free + c.coin_reguler + c.coin_cadangan <= 15;
          }).length;
          const blockedOrStopped = allClients.filter((c) => c.is_blocked || c.stop_next_day).length;
          const totalServerUnits = allClients.reduce((acc, c) => acc + c.server_purchase_units, 0);

          const pendingOrdersCount = ordersList.filter((o) => o.status === 'PENDING').length;
          const approvedOrders = ordersList.filter((o) => o.status === 'APPROVED');
          const approvedRevenueIdr = approvedOrders.reduce((acc, o) => acc + (o.amount_idr || 0), 0);

          const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
          const { ymd: todayJakarta } = getJakartaParts();
          const [ty, tm, td] = todayJakarta.split('-').map(Number);
          const todayUtcDate = new Date(Date.UTC(ty, tm - 1, td));
          const dow = todayUtcDate.getUTCDay();
          const diffToMonday = dow === 0 ? 6 : dow - 1;
          const curWeekStart = new Date(todayUtcDate.getTime() - diffToMonday * 86400000);

          const fmtDdMon = (d: Date) =>
            `${String(d.getUTCDate()).padStart(2, '0')} ${MONTH_NAMES[d.getUTCMonth()]}`;

          const weeklyOrders = [];
          for (let i = 7; i >= 0; i--) {
            const wStart = new Date(curWeekStart.getTime() - i * 7 * 86400000);
            const wEnd = new Date(wStart.getTime() + 6 * 86400000);
            const wStartStr = wStart.toISOString().slice(0, 10);
            const wEndExclStr = new Date(wStart.getTime() + 7 * 86400000).toISOString().slice(0, 10);

            const matching = ordersList.filter((o) => {
              const ordYmd = getJakartaParts(new Date(o.created_at)).ymd;
              return ordYmd >= wStartStr && ordYmd < wEndExclStr;
            });

            weeklyOrders.push({
              key: wStartStr,
              label: fmtDdMon(wStart),
              range_label: `${fmtDdMon(wStart)} - ${fmtDdMon(wEnd)}`,
              total: matching.length,
              approved: matching.filter((o) => o.status === 'APPROVED').length,
              pending: matching.filter((o) => o.status === 'PENDING').length,
              other: matching.filter((o) => o.status === 'REJECTED' || o.status === 'EXPIRED').length,
              revenue_idr: matching
                .filter((o) => o.status === 'APPROVED')
                .reduce((acc, o) => acc + (o.amount_idr || 0), 0),
            });
          }

          const monthlyOrders = [];
          for (let i = 5; i >= 0; i--) {
            const mDate = new Date(Date.UTC(ty, tm - 1 - i, 1));
            const mKey = `${mDate.getUTCFullYear()}-${String(mDate.getUTCMonth() + 1).padStart(2, '0')}`;
            const matching = ordersList.filter(
              (o) => getJakartaParts(new Date(o.created_at)).ym === mKey
            );
            const shortYear = String(mDate.getUTCFullYear()).slice(-2);
            monthlyOrders.push({
              key: mKey,
              label: `${MONTH_NAMES[mDate.getUTCMonth()]} ${shortYear}`,
              range_label: `${MONTH_NAMES[mDate.getUTCMonth()]} ${mDate.getUTCFullYear()}`,
              total: matching.length,
              approved: matching.filter((o) => o.status === 'APPROVED').length,
              pending: matching.filter((o) => o.status === 'PENDING').length,
              other: matching.filter((o) => o.status === 'REJECTED' || o.status === 'EXPIRED').length,
              revenue_idr: matching
                .filter((o) => o.status === 'APPROVED')
                .reduce((acc, o) => acc + (o.amount_idr || 0), 0),
            });
          }

          return res.json({
            stats: {
              total_customers: allClients.length,
              active_customers: activeCustomers,
              active_unlimited: activeUnlimited,
              low_coin_count: lowCoinCount,
              blocked_or_stopped_count: blockedOrStopped,
              pending_orders_count: pendingOrdersCount,
              approved_orders_count: approvedOrders.length,
              approved_revenue_idr: approvedRevenueIdr,
              total_server_units: totalServerUnits,
            },
            weekly_orders: weeklyOrders,
            monthly_orders: monthlyOrders,
            clients: includeLists ? allClients.slice(0, 50) : [],
            recent_orders: includeLists
              ? [...ordersList].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 50)
              : [],
          });
        }

        case 'rpc_admin_get_orders': {
          verifyAdminBearer(req.headers.authorization);
          expireStaleOrders();
          const statusFilter = String(body.p_status || 'ALL');
          const limit = Math.min(Math.max(Number(body.p_limit) || 20, 1), 50);
          const offset = Math.max(Number(body.p_offset) || 0, 0);

          const pendingCount = ordersList.filter((o) => o.status === 'PENDING').length;
          const filtered = ordersList
            .filter((o) => statusFilter === 'ALL' || o.status === statusFilter)
            .slice(offset, offset + limit);

          return res.json({
            pending_count: pendingCount,
            orders: filtered,
          });
        }

        case 'rpc_admin_approve_order': {
          const adminUser = verifyAdminBearer(req.headers.authorization);
          const order = ordersList.find((o) => o.id === body.p_order_id && o.status === 'PENDING');
          if (!order) {
            throw new Error(
              'ORDER_ALREADY_PROCESSED: Order tidak ditemukan atau sudah diproses sebelumnya.'
            );
          }
          if (new Date(order.expires_at).getTime() <= Date.now()) {
            order.status = 'EXPIRED';
            order.processed_at = new Date().toISOString();
            order.processed_by = adminUser;
            throw new Error('ORDER_EXPIRED: Order sudah melewati batas waktu 24 jam.');
          }

          const c = refreshClientCycles(order.no_wa);
          let settle = 0;
          let total = c.coin_free + c.coin_reguler + c.coin_cadangan;

          if (order.package_type === 'COIN') {
            c.coin_reguler += order.coin_amount;
            if (c.cadangan_terpakai > 0) {
              settle = Math.min(c.cadangan_terpakai, c.coin_reguler);
              c.coin_reguler -= settle;
              c.cadangan_terpakai -= settle;
              c.coin_cadangan = Math.min(serverSettings.default_cadangan_coins, c.coin_cadangan + settle);
            }
            c.stop_next_day = false;
            c.stop_triggered_date = null;
            c.updated_at = new Date().toISOString();

            total = c.coin_free + c.coin_reguler + c.coin_cadangan;
            insertLog(order.no_wa, 'TOPUP_REGULER', order.coin_amount, total, order.order_code);
            if (settle > 0) {
              insertLog(order.no_wa, 'PELUNASAN_CADANGAN', -settle, total, order.order_code);
            }
          } else {
            c.unlimited_until = addMonthsIso(c.unlimited_until, order.duration_months);
            c.stop_next_day = false;
            c.stop_triggered_date = null;
            c.updated_at = new Date().toISOString();
            total = c.coin_free + c.coin_reguler + c.coin_cadangan;
            insertLog(order.no_wa, 'AKTIVASI_UNLIMITED', 0, total, order.order_code);
          }

          order.status = 'APPROVED';
          order.processed_at = new Date().toISOString();
          order.processed_by = adminUser;

          emitClientSyncEvent({
            reason: 'order-approved',
            event: 'ORDER_APPROVED',
            no_wa: order.no_wa,
            order_code: order.order_code,
            package_name: order.package_name,
            package_type: order.package_type,
            coin_amount: order.coin_amount,
            duration_months: order.duration_months,
            settled_cadangan: settle,
            total_coins: total,
            synced_at: order.processed_at,
          });

          return res.json({
            success: true,
            order_code: order.order_code,
            no_wa: order.no_wa,
            settled_cadangan: settle,
            package_name: order.package_name,
            package_type: order.package_type,
            coin_amount: order.coin_amount,
            duration_months: order.duration_months,
            total_coins: total,
          });
        }

        case 'rpc_admin_reject_order': {
          const adminUser = verifyAdminBearer(req.headers.authorization);
          const order = ordersList.find((o) => o.id === body.p_order_id && o.status === 'PENDING');
          if (!order) throw new Error('ORDER_ALREADY_PROCESSED');
          order.status = 'REJECTED';
          order.processed_at = new Date().toISOString();
          order.processed_by = adminUser;
          order.notes = String(body.p_notes || '');
          return res.json({ success: true });
        }

        case 'rpc_admin_expire_stale_orders': {
          verifyAdminBearer(req.headers.authorization);
          const beforePending = ordersList.filter((o) => o.status === 'PENDING').length;
          expireStaleOrders();
          const afterPending = ordersList.filter((o) => o.status === 'PENDING').length;
          return res.json({ success: true, expired_count: Math.max(beforePending - afterPending, 0) });
        }

        case 'rpc_admin_toggle_kill_switch': {
          verifyAdminBearer(req.headers.authorization);
          serverSettings.maintenance_mode = Boolean(body.p_maintenance_mode);
          serverSettings.block_unauthorized_client = Boolean(body.p_block_unauthorized_client);
          serverSettings.updated_at = new Date().toISOString();
          emitClientSyncEvent({
            reason: 'kill-switch-updated',
            event: 'CONFIG_UPDATED',
            synced_at: serverSettings.updated_at,
          });
          return res.json({
            success: true,
            maintenance_mode: serverSettings.maintenance_mode,
            block_unauthorized_client: serverSettings.block_unauthorized_client,
          });
        }

        case 'rpc_admin_update_settings': {
          verifyAdminBearer(req.headers.authorization);
          const adminWa = normalizeWa(body.p_admin_wa);
          if (!adminWa) throw new Error('INVALID_ADMIN_WA: Nomor WhatsApp Admin harus berformat 08xxxxxxxxxx.');
          const qr = String(body.p_qr_code_url || '');
          if (qr.length > 450000) {
            throw new Error('QR_IMAGE_TOO_LARGE: Maksimal ukuran QR Code 300 KB.');
          }
          if (typeof body.p_server_code === 'string' && body.p_server_code.trim()) {
            serverSettings.server_code = body.p_server_code.trim();
          }
          serverSettings.admin_wa = adminWa;
          serverSettings.bank_name = String(body.p_bank_name || '').trim();
          serverSettings.bank_account_no = String(body.p_bank_account_no || '').trim();
          serverSettings.bank_account_name = String(body.p_bank_account_name || '').trim();
          serverSettings.qr_code_url = qr;
          serverSettings.default_free_coins = Math.max(Number(body.p_default_free_coins) || 0, 0);
          serverSettings.default_cadangan_coins = Math.max(Number(body.p_default_cadangan_coins) || 0, 0);
          serverSettings.maintenance_mode = Boolean(body.p_maintenance_mode);
          serverSettings.block_unauthorized_client = Boolean(body.p_block_unauthorized_client);
          serverSettings.client_app_signature = String(body.p_client_app_signature || '').trim();
          serverSettings.updated_at = new Date().toISOString();
          emitClientSyncEvent({
            reason: 'payment-settings-updated',
            event: 'CONFIG_UPDATED',
            synced_at: serverSettings.updated_at,
          });
          return res.json({ success: true, synced_at: serverSettings.updated_at });
        }

        case 'rpc_admin_manage_package': {
          verifyAdminBearer(req.headers.authorization);
          const id = String(body.p_id || '').trim() || `pkg-${Date.now()}`;
          const qrPkg = String(body.p_qr_code_url || '');
          const posterPkg = String(body.p_promo_poster_url || '');
          if (qrPkg.length > 450000) {
            throw new Error('QR_IMAGE_TOO_LARGE: Maksimal ukuran QR Code paket 300 KB.');
          }
          if (posterPkg.length > 600000) {
            throw new Error('POSTER_IMAGE_TOO_LARGE: Maksimal ukuran Poster Promosi 400 KB.');
          }
          const existing = coinPackages.find((p) => p.id === id);
          const nextPkg: PackageRecord = {
            id,
            name: String(body.p_name || '').trim(),
            package_type: body.p_package_type as 'COIN' | 'UNLIMITED' | 'NEGO',
            coin_amount: Math.max(Number(body.p_coin_amount) || 0, 0),
            duration_months: Math.max(Number(body.p_duration_months) || 0, 0),
            price_idr: Math.max(Number(body.p_price_idr) || 0, 0),
            service_fee_percent: Math.min(Math.max(Number(body.p_service_fee_percent) || 0, 0), 100),
            tax_percent: Math.min(Math.max(Number(body.p_tax_percent) || 0, 0), 100),
            discount_percent: Math.min(Math.max(Number(body.p_discount_percent) || 0, 0), 100),
            promo_active: Boolean(body.p_promo_active),
            promo_poster_url: posterPkg,
            promo_interval_minutes: Math.max(Math.trunc(Number(body.p_promo_interval_minutes) || 0), 0),
            description: String(body.p_description || ''),
            qr_code_url: qrPkg,
            is_active: Boolean(body.p_is_active),
            sort_order: Number(body.p_sort_order) || 10,
          };
          if (existing) {
            Object.assign(existing, nextPkg);
          } else {
            coinPackages.push(nextPkg);
          }
          serverSettings.updated_at = new Date().toISOString();
          emitClientSyncEvent({
            reason: 'packages-updated',
            event: 'CONFIG_UPDATED',
            synced_at: serverSettings.updated_at,
          });
          return res.json({ success: true, id, synced_at: serverSettings.updated_at });
        }

        case 'rpc_admin_set_client_access':
        case 'rpc_admin_toggle_client_block': {
          verifyAdminBearer(req.headers.authorization);
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER');
          const c = refreshClientCycles(wa);
          c.is_blocked = Boolean(body.p_is_blocked);
          c.block_reason = String(body.p_block_reason || '');
          c.updated_at = new Date().toISOString();
          emitClientSyncEvent({
            reason: 'client-access-updated',
            event: 'BALANCE_UPDATED',
            no_wa: wa,
            synced_at: c.updated_at,
          });
          return res.json({ success: true, no_wa: wa, is_blocked: c.is_blocked });
        }

        case 'rpc_admin_reset_client_email': {
          const adminUser = verifyAdminBearer(req.headers.authorization);
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.');
          const c = clientsMap.get(wa);
          if (!c) throw new Error('CUSTOMER_NOT_FOUND: Data pelanggan tidak ditemukan.');
          c.client_email = '';
          c.email_bound_at = null;
          c.updated_at = new Date().toISOString();
          const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
          insertLog(wa, 'ADMIN_RESET_EMAIL', 0, total, `BY-${adminUser}`);
          emitClientSyncEvent({
            reason: 'client-email-reset',
            event: 'BALANCE_UPDATED',
            no_wa: wa,
            synced_at: c.updated_at,
          });
          return res.json({ success: true, no_wa: wa });
        }

        case 'rpc_admin_get_customers': {
          verifyAdminBearer(req.headers.authorization);
          const search = String(body.p_search || '').trim().toLowerCase();
          const filter = String(body.p_filter || 'ALL');
          const limit = Math.min(Math.max(Number(body.p_limit) || 20, 1), 50);
          const offset = Math.max(Number(body.p_offset) || 0, 0);

          const all = Array.from(clientsMap.values()).sort((a, b) =>
            b.updated_at.localeCompare(a.updated_at)
          );
          const nowMs = Date.now();

          const stats = {
            total_customers: all.length,
            active_unlimited: all.filter(
              (c) => c.unlimited_until && new Date(c.unlimited_until).getTime() > nowMs
            ).length,
            low_coin_count: all.filter((c) => {
              const isUnl = c.unlimited_until && new Date(c.unlimited_until).getTime() > nowMs;
              return !isUnl && c.coin_free + c.coin_reguler + c.coin_cadangan <= 15;
            }).length,
            blocked_count: all.filter((c) => c.is_blocked).length,
            total_server_units: all.reduce((acc, c) => acc + c.server_purchase_units, 0),
          };

          const filtered = all.filter((c) => {
            const matchSearch =
              !search ||
              c.no_wa.toLowerCase().includes(search) ||
              c.customer_name.toLowerCase().includes(search) ||
              c.customer_notes.toLowerCase().includes(search) ||
              c.client_email.toLowerCase().includes(search);
            if (!matchSearch) return false;

            const isUnl = Boolean(c.unlimited_until && new Date(c.unlimited_until).getTime() > nowMs);
            const total = c.coin_free + c.coin_reguler + c.coin_cadangan;

            if (filter === 'ACTIVE') return !c.is_blocked && !c.stop_next_day;
            if (filter === 'UNLIMITED') return isUnl;
            if (filter === 'LOW_COIN') return !isUnl && total <= 15;
            if (filter === 'STOP_NEXT_DAY') return c.stop_next_day;
            if (filter === 'BLOCKED') return c.is_blocked;
            return true;
          });

          return res.json({
            stats,
            customers: filtered.slice(offset, offset + limit),
          });
        }

        case 'rpc_admin_upsert_customer': {
          verifyAdminBearer(req.headers.authorization);
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08 (10-14 digit).');

          let normalizedEmail: string | undefined;
          if (body.p_client_email !== undefined && body.p_client_email !== null) {
            const parsed = normalizeClientEmail(body.p_client_email);
            if (parsed === null) {
              throw new Error('INVALID_CLIENT_EMAIL: Format alamat email tidak valid.');
            }
            if (parsed) {
              for (const [otherWa, otherClient] of clientsMap.entries()) {
                if (otherWa !== wa && otherClient.client_email.toLowerCase() === parsed) {
                  throw new Error(
                    `EMAIL_ALREADY_BOUND: Email ini sudah terhubung dengan nomor HP/WA lain (${otherWa}). Ketentuan: 1 Email hanya untuk 1 Nomor HP/WA.`
                  );
                }
              }
            }
            normalizedEmail = parsed;
          }

          const c = refreshClientCycles(wa);
          c.customer_name = String(body.p_customer_name || '').trim();
          c.customer_notes = String(body.p_customer_notes || '').trim();
          if (normalizedEmail !== undefined) {
            c.client_email = normalizedEmail;
            c.email_bound_at = normalizedEmail ? c.email_bound_at || new Date().toISOString() : null;
          }
          c.updated_at = new Date().toISOString();
          return res.json({ success: true, no_wa: wa });
        }

        case 'rpc_admin_delete_customer': {
          verifyAdminBearer(req.headers.authorization);
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08 (10-14 digit).');
          if (!clientsMap.has(wa)) {
            throw new Error('CUSTOMER_NOT_FOUND: Data pelanggan tidak ditemukan.');
          }
          clientsMap.delete(wa);
          for (let i = ordersList.length - 1; i >= 0; i--) {
            if (ordersList[i].no_wa === wa) ordersList.splice(i, 1);
          }
          for (let i = logsList.length - 1; i >= 0; i--) {
            if (logsList[i].no_wa === wa) logsList.splice(i, 1);
          }
          emitClientSyncEvent({
            reason: 'customer-deleted',
            event: 'BALANCE_UPDATED',
            no_wa: wa,
            synced_at: new Date().toISOString(),
          });
          return res.json({ success: true, no_wa: wa });
        }

        case 'rpc_admin_prune_inactive_customers': {
          verifyAdminBearer(req.headers.authorization);
          const days = Math.max(Math.trunc(Number(body.p_inactive_days) || 30), 1);
          const cutoffMs = Date.now() - days * 86400000;
          const deletedWas: string[] = [];

          for (const [wa, c] of clientsMap.entries()) {
            const registeredAtMs = new Date(c.created_at || c.updated_at).getTime();
            if (Number.isFinite(registeredAtMs) && registeredAtMs >= cutoffMs) continue;

            if (c.unlimited_until) {
              const unlimitedMs = new Date(c.unlimited_until).getTime();
              if (Number.isFinite(unlimitedMs) && unlimitedMs >= cutoffMs) continue;
            }

            const hasRecentOrder = ordersList.some(
              (o) => o.no_wa === wa && new Date(o.created_at).getTime() >= cutoffMs
            );
            if (hasRecentOrder) continue;

            const hasRecentTxLog = logsList.some((l) => {
              if (l.no_wa !== wa) return false;
              const logMs = new Date(l.waktu).getTime();
              if (!Number.isFinite(logMs) || logMs < cutoffMs) return false;
              return (
                l.tipe_mutasi === 'TRANSAKSI' ||
                l.tipe_mutasi === 'EKSPOR' ||
                l.tipe_mutasi === 'TOPUP_REGULER' ||
                l.tipe_mutasi === 'AKTIVASI_UNLIMITED' ||
                l.tipe_mutasi === 'ADMIN_AKTIF_UNLIMITED' ||
                l.tipe_mutasi === 'PELUNASAN_CADANGAN' ||
                l.tipe_mutasi.startsWith('UNLIMITED_') ||
                l.tipe_mutasi.startsWith('MAINTENANCE_FREE_')
              );
            });
            if (hasRecentTxLog) continue;

            deletedWas.push(wa);
          }

          if (deletedWas.length > 0) {
            const deletedSet = new Set(deletedWas);
            for (const wa of deletedWas) {
              clientsMap.delete(wa);
            }
            for (let i = ordersList.length - 1; i >= 0; i--) {
              if (deletedSet.has(ordersList[i].no_wa)) ordersList.splice(i, 1);
            }
            for (let i = logsList.length - 1; i >= 0; i--) {
              if (deletedSet.has(logsList[i].no_wa)) logsList.splice(i, 1);
            }
            emitClientSyncEvent({
              reason: 'customers-pruned',
              event: 'BALANCE_UPDATED',
              synced_at: new Date().toISOString(),
            });
          }

          return res.json({
            success: true,
            deleted_count: deletedWas.length,
            deleted_was: deletedWas,
            inactive_days: days,
          });
        }

        case 'rpc_admin_adjust_customer_coins': {
          const adminUser = verifyAdminBearer(req.headers.authorization);
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER');
          const bucket = String(body.p_bucket || '');
          const delta = Math.trunc(Number(body.p_delta) || 0);
          if (delta === 0) throw new Error('INVALID_DELTA: Perubahan coin tidak boleh 0.');
          const reason = String(body.p_reason || '').trim();

          const c = refreshClientCycles(wa);
          if (bucket === 'FREE') c.coin_free = Math.max(c.coin_free + delta, 0);
          else if (bucket === 'REGULER') c.coin_reguler = Math.max(c.coin_reguler + delta, 0);
          else if (bucket === 'CADANGAN') c.coin_cadangan = Math.max(c.coin_cadangan + delta, 0);
          else throw new Error('INVALID_BUCKET: Gunakan FREE, REGULER, atau CADANGAN.');

          const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
          if (total > 0) {
            c.stop_next_day = false;
            c.stop_triggered_date = null;
          }
          c.updated_at = new Date().toISOString();

          insertLog(wa, `ADMIN_ADJUST_${bucket}`, delta, total, reason || `BY-${adminUser}`);
          emitClientSyncEvent({
            reason: 'coins-adjusted',
            event: 'BALANCE_UPDATED',
            no_wa: wa,
            total_coins: total,
            synced_at: c.updated_at,
          });
          return res.json({ success: true, total_coins: total });
        }

        case 'rpc_admin_set_customer_unlimited': {
          const adminUser = verifyAdminBearer(req.headers.authorization);
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER');
          const clear = Boolean(body.p_clear);
          const months = Math.max(Math.trunc(Number(body.p_months) || 1), 1);

          const c = refreshClientCycles(wa);
          if (clear) {
            c.unlimited_until = null;
          } else {
            c.unlimited_until = addMonthsIso(c.unlimited_until, months);
            c.stop_next_day = false;
            c.stop_triggered_date = null;
          }
          c.updated_at = new Date().toISOString();
          const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
          insertLog(
            wa,
            clear ? 'ADMIN_CABUT_UNLIMITED' : 'ADMIN_AKTIF_UNLIMITED',
            0,
            total,
            clear ? `BY-${adminUser}` : `${months}BLN-${adminUser}`
          );
          emitClientSyncEvent({
            reason: 'unlimited-updated',
            event: 'BALANCE_UPDATED',
            no_wa: wa,
            total_coins: total,
            synced_at: c.updated_at,
          });
          return res.json({ success: true, unlimited_until: c.unlimited_until });
        }

        case 'rpc_admin_get_customer_detail': {
          verifyAdminBearer(req.headers.authorization);
          const wa = normalizeWa(body.p_no_wa);
          if (!wa) throw new Error('INVALID_WA_NUMBER');
          const c = refreshClientCycles(wa);
          const orders = ordersList.filter((o) => o.no_wa === wa).slice(0, 10);
          const logs = logsList.filter((l) => l.no_wa === wa).slice(0, 20);
          return res.json({ customer: c, orders, logs });
        }

        default:
          return res.status(404).json({ error: `RPC tidak dikenal: ${fnName}` });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan pada server.';
      const status = msg.startsWith('UNAUTHORIZED_ADMIN_SESSION') ? 401 : 400;
      return res.status(status).json({ error: msg });
    }
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        allowedHosts: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const noStoreFiles = new Set([
      '/index.html',
      '/sw.js',
      '/registerSW.js',
      '/manifest.webmanifest',
    ]);
    app.use(
      express.static(distDir, {
        setHeaders: (res, filePath) => {
          const normalized = '/' + path.basename(filePath);
          if (
            noStoreFiles.has(normalized) ||
            filePath.endsWith('.html') ||
            /^workbox-.*\.js$/i.test(path.basename(filePath))
          ) {
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
            res.setHeader('Pragma', 'no-cache');
            res.setHeader('Expires', '0');
          } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Coin Server berjalan pada http://0.0.0.0:${PORT}`);
    setTimeout(() => {
      if (getActiveServerSupabase()) {
        void pingSupabaseKeepalive();
      }
    }, 5000);
    setInterval(() => {
      if (getActiveServerSupabase()) {
        void pingSupabaseKeepalive();
      }
    }, 12 * 60 * 60 * 1000);
  });
}

startServer().catch((err) => {
  console.error('Gagal memulai server:', err);
  process.exit(1);
});
