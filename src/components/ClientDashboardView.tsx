import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Coins,
  Download,
  Infinity as InfinityIcon,
  Layers,
  RefreshCw,
  ShieldBan,
  Zap,
} from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import {
  consumeClientCoins,
  getClientLogs,
  getClientStatus,
  normalizeClientEmail,
  subscribeClientCloudSync,
} from '../lib/api';
import {
  type ApprovedPurchaseNotice,
  buildNoticeFromSyncPayload,
  detectNewlyApprovedOrder,
} from '../lib/orderNotice';
import type { ActionType, ClientStatusResponse, CoinLog } from '../lib/types';
import { formatJakartaDateTime, formatWhatsAppDisplay, normalizeWhatsApp } from '../lib/wa';
import { PurchaseApprovedToast } from './PurchaseApprovedToast';

interface ClientDashboardViewProps {
  activeWa: string;
  activeEmail?: string;
  onChangeActiveWa: (normalizedWa: string) => void;
  onChangeActiveEmail?: (normalizedEmail: string) => void;
  onGoToPusatCoin: () => void;
}

export const ClientDashboardView: React.FC<ClientDashboardViewProps> = ({
  activeWa,
  activeEmail = '',
  onChangeActiveWa,
  onChangeActiveEmail,
  onGoToPusatCoin,
}) => {
  const [waInput, setWaInput] = useState(activeWa);
  const [emailInput, setEmailInput] = useState(activeEmail);
  const [statusData, setStatusData] = useState<ClientStatusResponse | null>(null);
  const [logs, setLogs] = useState<CoinLog[]>([]);
  const [logsOffset, setLogsOffset] = useState(0);
  const [hasMoreLogs, setHasMoreLogs] = useState(false);

  const [loading, setLoading] = useState(false);
  const [actionBusy, setActionBusy] = useState<ActionType | null>(null);
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [approvedNotice, setApprovedNotice] = useState<ApprovedPurchaseNotice | null>(null);

  const normalizedPreview = normalizeWhatsApp(waInput);

  const loadClientData = useCallback(
    async (targetWa = activeWa, silent = false, targetEmail = activeEmail) => {
      if (!targetWa) {
        setStatusData(null);
        setLogs([]);
        setLogsOffset(0);
        setHasMoreLogs(false);
        setSecurityError(null);
        setLoading(false);
        return;
      }
      if (!silent) setLoading(true);
      setSecurityError(null);
      try {
        const [statusRes, logRows] = await Promise.all([
          getClientStatus(targetWa, targetEmail),
          getClientLogs(targetWa, 20, 0, targetEmail),
        ]);
        const safeLogs = Array.isArray(logRows) ? logRows : [];
        const safeRecentOrders = Array.isArray(statusRes?.recent_orders)
          ? statusRes.recent_orders
          : [];
        setStatusData(statusRes);
        setLogs(safeLogs);
        setLogsOffset(safeLogs.length);
        setHasMoreLogs(safeLogs.length === 20);

        const newlyApproved = detectNewlyApprovedOrder(
          targetWa,
          safeRecentOrders,
          statusRes?.client?.total_coins
        );
        if (newlyApproved) {
          setApprovedNotice(newlyApproved);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Gagal memuat status client.';
        if (
          msg.includes('UNAUTHORIZED_CLIENT_BUILD') ||
          msg.includes('CLIENT_BLOCKED') ||
          msg.includes('EMAIL_ALREADY_BOUND') ||
          msg.includes('WA_BOUND_TO_OTHER_EMAIL') ||
          msg.includes('INVALID_CLIENT_EMAIL')
        ) {
          setSecurityError(msg);
          setStatusData(null);
        } else if (!silent) {
          setActionMessage({ type: 'error', text: msg });
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [activeWa, activeEmail]
  );

  // Fetch saat halaman dibuka, activeWa/activeEmail berubah, tab fokus kembali, atau saat Admin menyetujui order / ubah paket
  useEffect(() => {
    setWaInput(activeWa);
    setEmailInput(activeEmail);
    loadClientData(activeWa, false, activeEmail);
  }, [activeWa, activeEmail, loadClientData]);

  useEffect(() => {
    const unsubSync = subscribeClientCloudSync((payload) => {
      if (payload.no_wa && payload.no_wa !== activeWa) return;
      const notice = buildNoticeFromSyncPayload(activeWa, payload);
      if (notice) {
        setApprovedNotice(notice);
      }
      loadClientData(activeWa, true, activeEmail);
    });
    const onFocus = () => {
      loadClientData(activeWa, true, activeEmail);
    };
    window.addEventListener('focus', onFocus);
    return () => {
      unsubSync();
      window.removeEventListener('focus', onFocus);
    };
  }, [activeWa, activeEmail, loadClientData]);

  // Polling hemat egress: aktif HANYA jika client sedang memiliki order berstatus PENDING
  const hasPendingOrder = Boolean(
    statusData?.recent_orders?.some((ord) => ord.status === 'PENDING')
  );

  useEffect(() => {
    if (!hasPendingOrder || !activeWa) return;
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadClientData(activeWa, true, activeEmail);
      }
    }, 8000);
    return () => window.clearInterval(intervalId);
  }, [hasPendingOrder, activeWa, activeEmail, loadClientData]);

  const handleApplyWa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!normalizedPreview) {
      setActionMessage({
        type: 'error',
        text: 'Format Nomor HP/WA tidak valid. Gunakan awalan 08 (contoh: 081234567890).',
      });
      return;
    }
    const normEmail = normalizeClientEmail(emailInput);
    if (normEmail === null) {
      setActionMessage({
        type: 'error',
        text: 'Format Email client tidak valid.',
      });
      return;
    }
    setActionMessage(null);
    if (normEmail !== activeEmail) {
      onChangeActiveEmail?.(normEmail);
    }
    if (normalizedPreview !== activeWa) {
      onChangeActiveWa(normalizedPreview);
    } else if (normEmail === activeEmail) {
      void loadClientData(activeWa, false, normEmail);
    }
  };

  const handleRefreshClick = () => {
    setActionMessage(null);
    setSecurityError(null);
    setWaInput('');
    setEmailInput('');
    setStatusData(null);
    setLogs([]);
    setLogsOffset(0);
    setHasMoreLogs(false);
    setApprovedNotice(null);
    onChangeActiveEmail?.('');
    onChangeActiveWa('');
  };

  const handleConsume = async (actionType: ActionType) => {
    if (actionBusy || securityError) return;
    setActionBusy(actionType);
    setActionMessage(null);
    try {
      const refCode = `${actionType === 'TRANSAKSI' ? 'TRX' : 'EXP'}-${Date.now().toString().slice(-6)}`;
      const res = await consumeClientCoins(activeWa, actionType, refCode, activeEmail);
      const addedUnits = Number(res.added_server_units || 0);
      const unitNotice =
        addedUnits > 0
          ? ` (+${addedUnits} unit alokasi server dari aturan per 3 coin)`
          : '';
      if (res.maintenance_free) {
        setActionMessage({
          type: 'success',
          text: `${actionType === 'TRANSAKSI' ? 'Transaksi' : 'Ekspor'} berhasil dalam Mode Maintenance (Transaksi Client Dibebaskan — 0 coin terpotong).`,
        });
      } else if (res.is_unlimited) {
        setActionMessage({
          type: 'success',
          text: `${actionType === 'TRANSAKSI' ? 'Transaksi' : 'Ekspor'} berhasil dalam mode Unlimited (0 coin terpotong).${unitNotice}`,
        });
      } else {
        setActionMessage({
          type: 'success',
          text: `${actionType === 'TRANSAKSI' ? 'Transaksi (1 coin)' : 'Ekspor (50 coin)'} berhasil. Rincian potong: Free ${res.deducted_free}, Reguler ${res.deducted_reguler}, Cadangan ${res.deducted_cadangan}.${unitNotice}`,
        });
      }
      await loadClientData(activeWa, false, activeEmail);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Aksi gagal diproses.';
      if (
        msg.includes('UNAUTHORIZED_CLIENT_BUILD') ||
        msg.includes('CLIENT_BLOCKED') ||
        msg.includes('EMAIL_ALREADY_BOUND') ||
        msg.includes('WA_BOUND_TO_OTHER_EMAIL') ||
        msg.includes('INVALID_CLIENT_EMAIL')
      ) {
        setSecurityError(msg);
      } else {
        setActionMessage({ type: 'error', text: msg });
        await loadClientData(activeWa, false, activeEmail);
      }
    } finally {
      setActionBusy(null);
    }
  };

  const handleLoadMoreLogs = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const more = await getClientLogs(activeWa, 20, logsOffset, activeEmail);
      const safeMore = Array.isArray(more) ? more : [];
      setLogs((prev) => [...prev, ...safeMore]);
      setLogsOffset((prev) => prev + safeMore.length);
      setHasMoreLogs(safeMore.length === 20);
    } catch (err) {
      setActionMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memuat riwayat tambahan.',
      });
    } finally {
      setLoading(false);
    }
  };

  const client = statusData?.client;
  const isMaintenanceFree = Boolean(statusData?.maintenance_mode || client?.maintenance_mode);

  return (
    <div className="space-y-6">
      {/* Pemilih Akun WhatsApp & Email Client */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex-1">
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Dashboard Client
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Aturan 1 Email = 1 No HP (Bebas Device). Saldo & status diperbarui saat halaman dibuka, tombol segarkan ditekan, atau sebelum/sesudah transaksi.
            </p>
          </div>

          <form onSubmit={handleApplyWa} className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <div>
              <label htmlFor="client-wa-input" className="mb-1 block text-xs font-semibold text-slate-700">
                Nomor WhatsApp Aktif
              </label>
              <input
                id="client-wa-input"
                type="tel"
                value={waInput}
                onChange={(e) => setWaInput(e.target.value)}
                placeholder="081234567890"
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20 sm:w-44"
              />
            </div>
            <div>
              <label htmlFor="client-email-input" className="mb-1 block text-xs font-semibold text-slate-700">
                Email Client (Opsional)
              </label>
              <input
                id="client-email-input"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="kasir@toko.id"
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20 sm:w-48"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              Gunakan Akun
            </button>
            <button
              type="button"
              onClick={handleRefreshClick}
              disabled={loading}
              title="Segarkan & kosongkan nomor WA client"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Segarkan
            </button>
          </form>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          {activeWa ? (
            <span>
              Akun Terkonfirmasi:{' '}
              <strong className="font-mono text-slate-900">{formatWhatsAppDisplay(activeWa)}</strong>
            </span>
          ) : (
            <span className="text-slate-500">
              Belum ada nomor WA aktif (otomatis kosong saat disegarkan untuk mencegah transaksi ganda).
            </span>
          )}
          {(client?.client_email || activeEmail) && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Email Terhubung:{' '}
                <strong className="font-mono text-blue-700">{client?.client_email || activeEmail}</strong>
              </span>
            </>
          )}
          {activeWa && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-emerald-700">Bebas Device</span>
            </>
          )}
          {normalizedPreview && normalizedPreview !== activeWa && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-blue-700">
                Normalisasi input: <strong className="font-mono">{normalizedPreview}</strong> (klik Gunakan Akun)
              </span>
            </>
          )}
          {statusData?.server_time_jakarta && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono">Waktu Server WIB: {statusData.server_time_jakarta}</span>
            </>
          )}
        </div>
      </div>

      {!activeWa && !securityError && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-800">
            Masukkan Nomor WhatsApp Client Terlebih Dahulu
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Ketik nomor WA tujuan (awalan 08) lalu klik <strong className="text-slate-700">Gunakan Nomor</strong>. Saat halaman atau tombol <strong className="text-slate-700">Segarkan</strong> ditekan, nomor otomatis dikosongkan agar tidak terjadi transaksi atau pembelian paket ganda.
          </p>
        </div>
      )}

      {/* Kill-Switch / Blokir Keamanan */}
      {securityError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-300 bg-red-50 p-6 text-red-950"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
              <ShieldBan className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-red-900">
                Transaksi Dihentikan oleh Keamanan Server
              </h2>
              <p className="text-sm text-red-800">{securityError}</p>
              <button
                type="button"
                onClick={() => loadClientData(activeWa)}
                className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Periksa Status Server Kembali
              </button>
            </div>
          </div>
        </div>
      )}

      {!securityError && client && (
        <>
          {/* Mode Maintenance — Transaksi Client Dibebaskan Tanpa Gangguan */}
          {isMaintenanceFree && (
            <div className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-emerald-950">
                    Mode Maintenance Server Aktif — Transaksi Client Dibebaskan
                  </h2>
                  <p className="text-xs text-emerald-800">
                    Selama maintenance berlangsung, seluruh transaksi dan ekspor data tetap berjalan normal tanpa gangguan dan bebas potongan coin (0 coin).
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs font-bold text-emerald-800 shrink-0">
                0 Coin · Bebas Hambatan
              </span>
            </div>
          )}

          {/* Status Unlimited Aktif */}
          {client.is_unlimited && (
            <div className="flex flex-col gap-3 rounded-2xl border border-blue-300 bg-blue-700 p-5 text-white sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <InfinityIcon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold">Mode Paket Unlimited Coin Aktif</h2>
                  <p className="text-xs text-blue-100">
                    Transaksi (1 coin) dan Ekspor (50 coin) tidak memotong saldo Coin Free, Reguler, maupun Cadangan hingga masa aktif selesai.
                  </p>
                </div>
              </div>
              <div className="font-mono text-xs font-semibold text-white shrink-0">
                Berlaku s/d: {formatJakartaDateTime(client.unlimited_until)}
              </div>
            </div>
          )}

          {/* Peringatan Blokir Hari Berikutnya / Sisa <= 15 Coin */}
          {!isMaintenanceFree && client.is_blocked_next_day && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-2xl border border-red-300 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <div>
                  <h2 className="text-sm font-bold text-red-950">
                    Transaksi Dihentikan (Saldo Habis Sejak {client.stop_triggered_date})
                  </h2>
                  <p className="text-xs text-red-800">
                    Sesuai aturan server, transaksi hari berikutnya dihentikan sampai Anda membeli paket coin atau order disetujui Admin Server.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onGoToPusatCoin}
                className="min-h-[42px] rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 whitespace-nowrap shrink-0"
              >
                Isi Ulang di Pusat Coin
              </button>
            </div>
          )}

          {!client.is_blocked_next_day && client.stop_next_day && !client.is_unlimited && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <p className="text-xs font-medium text-red-900">
                  <strong>Peringatan Penghentian:</strong> Seluruh saldo coin Anda habis hari ini. Transaksi akan dihentikan mulai hari berikutnya (WIB) bila saldo belum terisi.
                </p>
              </div>
              <button
                type="button"
                onClick={onGoToPusatCoin}
                className="min-h-[40px] rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 whitespace-nowrap shrink-0"
              >
                Beli Paket Coin
              </button>
            </div>
          )}

          {!client.stop_next_day && client.low_coin_warning && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <p className="text-xs font-medium text-amber-950">
                  <strong>Saldo Menipis:</strong> Sisa total coin Anda tinggal{' '}
                  <span className="font-mono font-bold">{client.total_coins} coin</span> (ambang batas 15 coin). Segera isi ulang di Pusat Coin.
                </p>
              </div>
              <button
                type="button"
                onClick={onGoToPusatCoin}
                className="min-h-[40px] rounded-xl bg-amber-700 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-800 whitespace-nowrap shrink-0"
              >
                Top Up Coin
              </button>
            </div>
          )}

          {/* 3 Jenis Coin Terpisah */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-700">1. Coin Free (Prioritas Pertama)</span>
                <Coins className="h-4 w-4 text-blue-700" />
              </div>
              <p className="mt-3 font-mono text-3xl font-bold tabular-nums text-slate-900">
                {client.coin_free}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Reset bulanan ke kuota {statusData?.payment_info?.default_free_coins ?? 300} coin · Siklus {client.free_reset_month}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-700">2. Coin Reguler (Prioritas Kedua)</span>
                <Layers className="h-4 w-4 text-blue-700" />
              </div>
              <p className="mt-3 font-mono text-3xl font-bold tabular-nums text-blue-700">
                {client.coin_reguler}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Tidak hangus · Dipakai setelah Coin Free habis
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-700">3. Coin Cadangan (Darurat)</span>
                <CheckCircle2 className="h-4 w-4 text-red-600" />
              </div>
              <p className="mt-3 font-mono text-3xl font-bold tabular-nums text-slate-900">
                {client.coin_cadangan}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Terisi ulang {statusData?.payment_info?.default_cadangan_coins ?? 100} / 3 bulan ·{' '}
                <span className={client.cadangan_terpakai > 0 ? 'font-semibold text-red-700' : ''}>
                  Terpakai belum lunas: {client.cadangan_terpakai}
                </span>
              </p>
            </div>
          </div>

          {/* Panel Aksi Transaksi & Ekspor + Ringkasan 3 Coin */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7 space-y-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-base font-bold text-slate-900">Operasional Client</h2>
                <span className="text-xs text-slate-500">
                  Biaya: 1 Coin / Transaksi · 50 Coin / Ekspor
                </span>
              </div>

              {actionMessage && (
                <div
                  role="status"
                  className={`rounded-xl border p-3.5 text-xs font-medium ${
                    actionMessage.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-red-200 bg-red-50 text-red-900'
                  }`}
                >
                  {actionMessage.text}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={Boolean(actionBusy) || (!isMaintenanceFree && client.is_blocked_next_day)}
                  onClick={() => handleConsume('TRANSAKSI')}
                  className="flex min-h-[52px] items-center justify-between rounded-xl bg-blue-700 px-4 py-3 text-left text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="flex items-center gap-2.5 text-sm font-semibold">
                    <Zap className="h-4 w-4 shrink-0" />
                    {actionBusy === 'TRANSAKSI' ? 'Memproses...' : 'Jalankan 1 Transaksi'}
                  </span>
                  <span className="font-mono text-xs font-semibold text-blue-100">
                    {isMaintenanceFree || client.is_unlimited ? '0 Coin' : '-1 Coin'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={Boolean(actionBusy) || (!isMaintenanceFree && client.is_blocked_next_day)}
                  onClick={() => handleConsume('EKSPOR')}
                  className="flex min-h-[52px] items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-3 text-left text-slate-900 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="flex items-center gap-2.5 text-sm font-semibold">
                    <Download className="h-4 w-4 shrink-0 text-red-600" />
                    {actionBusy === 'EKSPOR' ? 'Memproses...' : 'Ekspor Data'}
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-600">
                    {isMaintenanceFree || client.is_unlimited ? '0 Coin' : '-50 Coin'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
              <div>
                <h2 className="text-base font-bold text-slate-900">Ringkasan Pemakaian & Paket</h2>
                <div className="mt-3 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Total Saldo Tersedia</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {client.total_coins} Coin
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Unit Alokasi Server (Per 3 Coin)</span>
                    <span className="font-mono font-bold text-blue-700 tabular-nums">
                      {client.server_purchase_units} Unit (progres {client.used_coin_accumulator}/3)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Pelunasan Cadangan Otomatis</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {client.cadangan_terpakai > 0
                        ? `Dipotong ${client.cadangan_terpakai} saat top up reguler`
                        : 'Lunas (0)'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onGoToPusatCoin}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700"
              >
                Beli Coin atau Paket Unlimited di Pusat Coin
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Riwayat Mutasi Ringkas (Pagination 20 baris, hemat egress) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Riwayat Mutasi Coin</h2>
              <span className="text-xs text-slate-500">Maks 20 baris per muat</span>
            </div>

            {logs.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-500">
                Belum ada mutasi coin tercatat untuk nomor WhatsApp ini.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-4 font-semibold">Tipe Mutasi</th>
                      <th className="py-2 px-3 font-semibold">Referensi</th>
                      <th className="py-2 px-3 text-right font-semibold">Perubahan</th>
                      <th className="py-2 px-3 text-right font-semibold">Saldo Akhir</th>
                      <th className="py-2 pl-3 text-right font-semibold">Waktu (WIB)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {logs.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-4 font-semibold text-slate-800">{row.tipe_mutasi}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-500">{row.referensi_kode || '-'}</td>
                        <td
                          className={`py-2.5 px-3 text-right font-mono font-semibold tabular-nums ${
                            row.perubahan_coin > 0
                              ? 'text-emerald-700'
                              : row.perubahan_coin < 0
                              ? 'text-red-700'
                              : 'text-blue-700'
                          }`}
                        >
                          {row.perubahan_coin > 0 ? `+${row.perubahan_coin}` : row.perubahan_coin}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-900">
                          {row.saldo_setelah}
                        </td>
                        <td className="py-2.5 pl-3 text-right font-mono text-slate-500">
                          {formatJakartaDateTime(row.waktu)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {hasMoreLogs && (
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={handleLoadMoreLogs}
                  disabled={loading}
                  className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {loading ? 'Memuat...' : 'Muat 20 Log Berikutnya'}
                </button>
              </div>
            )}
          </div>
        </>
      )}

      <PurchaseApprovedToast
        notice={approvedNotice}
        onClose={() => setApprovedNotice(null)}
      />
    </div>
  );
};
