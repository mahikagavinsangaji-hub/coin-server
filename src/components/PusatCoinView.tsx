import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  MessageCircle,
  QrCode,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useCallback, useEffect, useState } from 'react';
import {
  createClientOrder,
  fetchActivePackages,
  getClientStatus,
  normalizeClientEmail,
  readClientCloudSnapshot,
  subscribeClientCloudSync,
} from '../lib/api';
import {
  type ApprovedPurchaseNotice,
  buildNoticeFromSyncPayload,
  detectNewlyApprovedOrder,
  recordTrackedPendingOrder,
} from '../lib/orderNotice';
import {
  computePackagePricing,
  type ClientStatusResponse,
  type CoinOrder,
  type CoinPackage,
} from '../lib/types';
import {
  buildWhatsAppLink,
  formatIDR,
  formatJakartaDateTime,
  formatWhatsAppDisplay,
  normalizeWhatsApp,
  openExternalWhatsApp,
} from '../lib/wa';
import { PurchaseApprovedToast } from './PurchaseApprovedToast';

interface PusatCoinViewProps {
  activeWa: string;
  activeEmail?: string;
  onChangeActiveWa: (normalizedWa: string) => void;
  onChangeActiveEmail?: (normalizedEmail: string) => void;
  onBackToDashboard: () => void;
  highlightedPkgId?: string | null;
  promoClickSeq?: number;
}

export const PusatCoinView: React.FC<PusatCoinViewProps> = ({
  activeWa,
  activeEmail = '',
  onChangeActiveWa,
  onChangeActiveEmail,
  onBackToDashboard,
  highlightedPkgId = null,
  promoClickSeq = 0,
}) => {
  const [waInput, setWaInput] = useState(activeWa);
  const [emailInput, setEmailInput] = useState(activeEmail);
  const [packages, setPackages] = useState<CoinPackage[]>([]);
  const [statusData, setStatusData] = useState<ClientStatusResponse | null>(null);
  const [createdOrder, setCreatedOrder] = useState<CoinOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [submittingPkgId, setSubmittingPkgId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [approvedNotice, setApprovedNotice] = useState<ApprovedPurchaseNotice | null>(null);
  const [focusedPromoPkgId, setFocusedPromoPkgId] = useState<string | null>(highlightedPkgId);

  const [syncedAt, setSyncedAt] = useState<string>(() => readClientCloudSnapshot()?.synced_at || '');
  const normalizedWa = normalizeWhatsApp(waInput);

  const loadPusatData = useCallback(
    async (forceRefresh = false, silent = false, targetWa = activeWa, targetEmail = activeEmail) => {
      if (!silent) setLoading(true);
      setErrorMsg(null);
      try {
        if (!targetWa) {
          const pkgs = await fetchActivePackages(forceRefresh);
          setPackages(Array.isArray(pkgs) ? pkgs : []);
          setStatusData(null);
          const snap = readClientCloudSnapshot();
          if (snap?.synced_at) setSyncedAt(snap.synced_at);
          return;
        }

        const [pkgs, st] = await Promise.all([
          fetchActivePackages(forceRefresh),
          getClientStatus(targetWa, targetEmail),
        ]);
        const safePkgs = Array.isArray(pkgs) ? pkgs : [];
        const safeOrders = Array.isArray(st?.recent_orders) ? st.recent_orders : [];
        setPackages(safePkgs);
        setStatusData(st);

        const newlyApproved = detectNewlyApprovedOrder(
          targetWa,
          safeOrders,
          st?.client?.total_coins
        );
        if (newlyApproved) {
          setApprovedNotice(newlyApproved);
          setCreatedOrder((prev) =>
            prev && prev.order_code === newlyApproved.order_code
              ? { ...prev, status: 'APPROVED' }
              : prev
          );
        }

        const snap = readClientCloudSnapshot();
        if (snap?.synced_at) setSyncedAt(snap.synced_at);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Gagal memuat daftar paket coin.';
        if (
          msg.includes('CLIENT_BLOCKED') ||
          msg.includes('UNAUTHORIZED_CLIENT_BUILD') ||
          msg.includes('EMAIL_ALREADY_BOUND') ||
          msg.includes('WA_BOUND_TO_OTHER_EMAIL') ||
          msg.includes('INVALID_CLIENT_EMAIL')
        ) {
          setStatusData(null);
        }
        const snap = readClientCloudSnapshot();
        if (snap && Array.isArray(snap.packages) && snap.packages.length > 0) {
          setPackages(snap.packages);
          setSyncedAt(snap.synced_at);
        }
        if (!silent) {
          setErrorMsg(msg);
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [activeWa, activeEmail]
  );

  useEffect(() => {
    setWaInput(activeWa);
    setEmailInput(activeEmail);
    loadPusatData(false, false, activeWa, activeEmail);
  }, [activeWa, activeEmail, loadPusatData]);

  useEffect(() => {
    const unsub = subscribeClientCloudSync((payload) => {
      if (payload.no_wa && payload.no_wa !== activeWa) return;
      const notice = buildNoticeFromSyncPayload(activeWa, payload);
      if (notice) {
        setApprovedNotice(notice);
        setCreatedOrder((prev) =>
          prev && prev.order_code === notice.order_code
            ? { ...prev, status: 'APPROVED' }
            : prev
        );
      }
      loadPusatData(payload.event === 'CONFIG_UPDATED', true, activeWa, activeEmail);
    });
    const onFocus = () => {
      loadPusatData(true, true, activeWa, activeEmail);
    };
    window.addEventListener('focus', onFocus);
    return () => {
      unsub();
      window.removeEventListener('focus', onFocus);
    };
  }, [activeWa, activeEmail, loadPusatData]);

  const hasPendingOrder = Boolean(
    createdOrder?.status === 'PENDING' ||
      statusData?.recent_orders?.some((ord) => ord.status === 'PENDING')
  );

  useEffect(() => {
    if (!hasPendingOrder || !activeWa) return;
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadPusatData(false, true, activeWa, activeEmail);
      }
    }, 8000);
    return () => window.clearInterval(intervalId);
  }, [hasPendingOrder, activeWa, activeEmail, loadPusatData]);

  useEffect(() => {
    if (!highlightedPkgId) return;
    setFocusedPromoPkgId(highlightedPkgId);
    const timer = window.setTimeout(() => {
      const targetEl = document.getElementById(`pkg-${highlightedPkgId}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [highlightedPkgId, promoClickSeq, packages.length]);

  const handleConfirmWa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!normalizedWa) {
      setErrorMsg('Nomor HP/WA tidak valid. Wajib diawali 08 (contoh: 081234567890).');
      return;
    }
    const normEmail = normalizeClientEmail(emailInput);
    if (normEmail === null) {
      setErrorMsg('Format Email client tidak valid.');
      return;
    }
    setErrorMsg(null);
    if (normEmail !== activeEmail) {
      onChangeActiveEmail?.(normEmail);
    }
    if (normalizedWa !== activeWa) {
      onChangeActiveWa(normalizedWa);
    } else if (normEmail === activeEmail) {
      void loadPusatData(true, false, activeWa, normEmail);
    }
  };

  const handleRefreshPackages = () => {
    setErrorMsg(null);
    setWaInput('');
    setEmailInput('');
    setCreatedOrder(null);
    setStatusData(null);
    setApprovedNotice(null);
    onChangeActiveEmail?.('');
    onChangeActiveWa('');
    void loadPusatData(true, false, '', '');
  };

  const handleOrderPackage = async (pkg: CoinPackage) => {
    const targetWa = normalizedWa || activeWa;
    if (!targetWa) {
      setErrorMsg('Masukkan Nomor HP/WA aktif terlebih dahulu (format 08...) sebelum memilih paket.');
      return;
    }
    const targetEmail = normalizeClientEmail(emailInput || activeEmail);
    if (targetEmail === null) {
      setErrorMsg('Format Email client tidak valid.');
      return;
    }
    if (targetEmail !== activeEmail) {
      onChangeActiveEmail?.(targetEmail);
    }
    if (targetWa !== activeWa) {
      onChangeActiveWa(targetWa);
    }

    if (pkg.package_type === 'NEGO') {
      const adminWa = statusData?.payment_info.admin_wa || '081234567890';
      const msg = `Halo Admin Server, saya ingin nego Paket 1 Tahun Unlimited Coin.\nNomor HP/WA Akun: ${targetWa}${targetEmail ? `\nEmail Akun: ${targetEmail}` : ''}\nMohon informasi harga terbaiknya. Terima kasih.`;
      openExternalWhatsApp(buildWhatsAppLink(adminWa, msg));
      return;
    }

    const existingPendingSamePkg = statusData?.recent_orders?.find(
      (ord) => ord.status === 'PENDING' && ord.package_id === pkg.id && ord.no_wa === targetWa
    );
    if (existingPendingSamePkg) {
      setErrorMsg(
        `Pembelian ganda dicegah: sudah ada order PENDING (${existingPendingSamePkg.order_code}) untuk ${pkg.name} pada nomor ${formatWhatsAppDisplay(targetWa)}.`
      );
      return;
    }

    if (submittingPkgId) return;
    setSubmittingPkgId(pkg.id);
    setErrorMsg(null);
    try {
      const res = await createClientOrder(targetWa, pkg.id, targetEmail);
      recordTrackedPendingOrder(targetWa, res.order.order_code);
      setCreatedOrder({
        ...res.order,
        qr_code_url: res.order.qr_code_url || res.payment_info.qr_code_url,
      });
      await loadPusatData(false, true, targetWa, targetEmail);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal membuat order pembelian coin.');
    } finally {
      setSubmittingPkgId(null);
    }
  };

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadQr = (dataUrl: string, orderCode: string) => {
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `qr-${orderCode}.webp`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const payment = statusData?.payment_info;
  const activeOrderQr = createdOrder?.qr_code_url || payment?.qr_code_url || '';

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Pusat Coin — Aktivasi Otomatis via Nomor WA
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Tanpa input token manual. Setiap paket menampilkan QR Code sesuai nominal harga paket saat checkout dan tersinkron otomatis dengan cloud server.
              {syncedAt ? ` · Sinkron Cloud: ${formatJakartaDateTime(syncedAt)}` : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefreshPackages}
            disabled={loading}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Segarkan Paket
          </button>
        </div>

        <form
          onSubmit={handleConfirmWa}
          className="mt-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex-1">
            <label htmlFor="pusat-wa" className="block text-xs font-bold text-slate-800">
              1. Konfirmasi Nomor HP / WA & Email Tujuan Aktivasi (1 Email = 1 No HP · Bebas Device)
            </label>
            <p className="text-xs text-slate-500">
              Otomatis dinormalisasi ke format{' '}
              <span className="font-mono font-semibold text-blue-700">
                {normalizedWa || 'Format harus 08...'}
              </span>
              {(statusData?.client?.client_email || emailInput.trim()) && (
                <span className="ml-2 font-mono text-slate-700">
                  · {statusData?.client?.client_email || emailInput.trim().toLowerCase()}
                </span>
              )}
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              id="pusat-wa"
              type="tel"
              value={waInput}
              onChange={(e) => setWaInput(e.target.value)}
              placeholder="081234567890"
              className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-blue-700 focus:outline-none sm:w-44"
            />
            <input
              id="pusat-email"
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Email (opsional)"
              className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-blue-700 focus:outline-none sm:w-48"
            />
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
            >
              Konfirmasi Akun
            </button>
          </div>
        </form>
      </div>

      {errorMsg && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-red-900">
          {errorMsg}
        </div>
      )}

      <AnimatePresence>
        {createdOrder && payment && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-order-title"
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setCreatedOrder(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
            >
              <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />

              <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-blue-700">
                    Order Dibuat · Berlaku 24 Jam
                  </p>
                  <h2
                    id="checkout-order-title"
                    className="mt-0.5 font-mono text-xl font-extrabold text-slate-900"
                  >
                    {createdOrder.order_code}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    HP/WA: <strong className="font-mono text-slate-800">{formatWhatsAppDisplay(createdOrder.no_wa)}</strong> ·{' '}
                    <strong>{createdOrder.package_name}</strong> ·{' '}
                    <strong className="font-mono text-blue-700">{formatIDR(createdOrder.amount_idr)}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy('order', createdOrder.order_code)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    {copiedKey === 'order' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span className="hidden sm:inline">Salin Kode</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreatedOrder(null)}
                    aria-label="Tutup jendela pembayaran"
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-xs font-bold text-slate-900">
                      1. Scan QR Code / Transfer ({formatIDR(createdOrder.amount_idr)})
                    </h3>
                    <div className="space-y-1.5 text-xs">
                      <p className="text-slate-600">
                        Bank: <strong className="text-slate-900">{payment.bank_name}</strong>
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-slate-600">
                          No. Rekening:{' '}
                          <strong className="font-mono text-sm text-slate-900">{payment.bank_account_no}</strong>
                        </p>
                        <button
                          type="button"
                          onClick={() => handleCopy('rek', payment.bank_account_no)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                        >
                          {copiedKey === 'rek' ? <Check className="h-3 w-3 text-emerald-700" /> : <Copy className="h-3 w-3" />}
                          Salin
                        </button>
                      </div>
                      <p className="text-slate-600">
                        Atas Nama: <strong className="text-slate-900">{payment.bank_account_name}</strong>
                      </p>
                    </div>

                    {activeOrderQr ? (
                      <div className="flex flex-col items-center gap-2 pt-1 text-center">
                        <img
                          src={activeOrderQr}
                          alt={`QR Code Pembayaran ${createdOrder.package_name}`}
                          referrerPolicy="no-referrer"
                          className="h-44 w-44 rounded-xl border border-slate-200 bg-white object-contain p-2 shadow-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handleDownloadQr(activeOrderQr, createdOrder.order_code)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Unduh QR Code
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white p-3 text-xs text-slate-500">
                        <QrCode className="h-4 w-4 shrink-0" />
                        Admin belum mengunggah QR Code untuk paket ini. Silakan transfer ke nomor rekening di atas.
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold text-slate-900">
                        2. Kirim Bukti Transfer ke WhatsApp Admin
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600">
                        Kirim bukti transfer beserta Kode Order{' '}
                        <strong className="font-mono text-slate-900">{createdOrder.order_code}</strong> ke WhatsApp Admin:{' '}
                        <strong className="font-mono text-blue-700">
                          {formatWhatsAppDisplay(payment.admin_wa)}
                        </strong>
                      </p>
                      <p className="text-xs leading-relaxed text-slate-500">
                        Setelah Admin menyetujui order, segarkan Dashboard Client Anda — coin atau paket Unlimited aktif otomatis pada nomor {formatWhatsAppDisplay(createdOrder.no_wa)}.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          const msg = `Halo Admin Server, saya sudah melakukan pembayaran order coin:\nKode Order: ${createdOrder.order_code}\nNomor HP/WA Akun: ${createdOrder.no_wa}\nPaket: ${createdOrder.package_name}\nNominal: ${formatIDR(createdOrder.amount_idr)}\n\nBerikut saya lampirkan bukti transfernya. Terima kasih.`;
                          openExternalWhatsApp(buildWhatsAppLink(payment.admin_wa, msg));
                        }}
                        className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Kirim Bukti Transfer via WhatsApp
                        <ExternalLink className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={onBackToDashboard}
                        className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        Kembali ke Dashboard Client
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => {
          const isNego = pkg.package_type === 'NEGO';
          const isBusy = submittingPkgId === pkg.id;
          const pricing = computePackagePricing(pkg);
          const isPromoFocused = focusedPromoPkgId === pkg.id;
          return (
            <div
              key={pkg.id}
              id={`pkg-${pkg.id}`}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                isPromoFocused
                  ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/25 shadow-sm'
                  : isNego
                  ? 'border-blue-300 bg-blue-50/40'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">
                    {pkg.package_type === 'COIN'
                      ? `${pkg.coin_amount.toLocaleString('id-ID')} Coin Reguler`
                      : pkg.package_type === 'UNLIMITED'
                      ? `${pkg.duration_months} Bulan Unlimited`
                      : '1 Tahun Unlimited'}
                  </span>
                  {isNego ? (
                    <Sparkles className="h-4 w-4 text-red-600" />
                  ) : (
                    <ShoppingBag className="h-4 w-4 text-blue-700" />
                  )}
                </div>

                {pkg.promo_active && pkg.promo_poster_url && (
                  <div className="mt-2.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                    <img
                      src={pkg.promo_poster_url}
                      alt={`Poster Promosi ${pkg.name}`}
                      referrerPolicy="no-referrer"
                      className="h-20 w-full object-cover"
                    />
                  </div>
                )}

                <h2 className="mt-2.5 text-base font-bold text-slate-900">{pkg.name}</h2>

                {isNego ? (
                  <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-blue-700">
                    Nego Admin Server
                  </p>
                ) : (
                  <div className="mt-2">
                    {pricing.hasAdjustments && (
                      <p className="font-mono text-xs text-slate-400 line-through">
                        {formatIDR(pricing.basePrice)}
                      </p>
                    )}
                    <p className="font-mono text-2xl font-bold tabular-nums text-blue-700">
                      {formatIDR(pricing.finalPrice)}
                    </p>
                    {pricing.hasAdjustments && (
                      <div className="mt-1 space-y-0.5 text-[11px] font-medium text-slate-600">
                        {pricing.discountPercent > 0 && (
                          <p className="text-emerald-700">
                            Diskon {pricing.discountPercent}% (-{formatIDR(pricing.discountAmount)})
                          </p>
                        )}
                        {pricing.serviceFeePercent > 0 && (
                          <p>
                            Biaya Layanan {pricing.serviceFeePercent}% (+{formatIDR(pricing.serviceFeeAmount)})
                          </p>
                        )}
                        {pricing.taxPercent > 0 && (
                          <p>
                            Pajak {pricing.taxPercent}% (+{formatIDR(pricing.taxAmount)})
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <p className="mt-2 text-xs leading-relaxed text-slate-600">{pkg.description}</p>

                {!isNego && pkg.qr_code_url && (
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <QrCode className="h-3.5 w-3.5" />
                    QR Code nominal {formatIDR(pricing.finalPrice)} tersedia
                  </p>
                )}
              </div>

              <button
                type="button"
                disabled={Boolean(submittingPkgId)}
                onClick={() => handleOrderPackage(pkg)}
                className={`mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-colors disabled:opacity-60 ${
                  isNego ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-700 hover:bg-blue-800'
                }`}
              >
                {isNego ? (
                  <>
                    <MessageCircle className="h-4 w-4" />
                    Hubungi WhatsApp Admin Server
                  </>
                ) : isBusy ? (
                  'Membuat Order...'
                ) : (
                  'Pilih Paket & Buat Order'
                )}
              </button>
            </div>
          );
        })}
      </div>

      {statusData && Array.isArray(statusData.recent_orders) && statusData.recent_orders.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="mb-3 text-base font-bold text-slate-900">
            5 Order Terakhir untuk {formatWhatsAppDisplay(activeWa)}
          </h2>
          <div className="divide-y divide-slate-100">
            {statusData.recent_orders.map((ord) => (
              <div
                key={ord.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900">{ord.order_code}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-xs font-semibold text-blue-700">{ord.package_name}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Dibuat: {formatJakartaDateTime(ord.created_at)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-700">
                    {ord.amount_idr > 0 ? formatIDR(ord.amount_idr) : 'Nego WA'}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      ord.status === 'APPROVED'
                        ? 'text-emerald-700'
                        : ord.status === 'PENDING'
                        ? 'text-amber-700'
                        : ord.status === 'REJECTED'
                        ? 'text-red-700'
                        : 'text-slate-500'
                    }`}
                  >
                    {ord.status === 'APPROVED' && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {ord.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <PurchaseApprovedToast
        notice={approvedNotice}
        onClose={() => setApprovedNotice(null)}
      />
    </div>
  );
};
