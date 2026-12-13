import {
  AlertTriangle,
  Ban,
  Check,
  CheckCircle2,
  Coins,
  Copy,
  Download,
  ExternalLink,
  Infinity as InfinityIcon,
  Mail,
  MessageCircle,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  SlidersHorizontal,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useCallback, useEffect, useState } from 'react';
import {
  adminAdjustCustomerCoins,
  adminDeleteCustomer,
  adminGetCustomerDetail,
  adminGetCustomers,
  adminPruneInactiveCustomers,
  adminResetClientEmail,
  adminSetCustomerUnlimited,
  adminToggleClientBlock,
  adminUpsertCustomer,
  normalizeClientEmail,
} from '../lib/api';
import type {
  AdminClientRow,
  AdminCustomerDetailResponse,
  AdminCustomerStats,
  CustomerFilterType,
} from '../lib/types';
import {
  buildWhatsAppLink,
  formatIDR,
  formatJakartaDateTime,
  formatWhatsAppDisplay,
  normalizeWhatsApp,
  openExternalWhatsApp,
} from '../lib/wa';

interface AdminCustomersViewProps {
  token: string;
  onAuthError: (err: unknown) => void;
}

export const AdminCustomersView: React.FC<AdminCustomersViewProps> = ({ token, onAuthError }) => {
  const [customers, setCustomers] = useState<AdminClientRow[]>([]);
  const [stats, setStats] = useState<AdminCustomerStats | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<CustomerFilterType>('ALL');
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Add New Customer Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newWa, setNewWa] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [savingNew, setSavingNew] = useState(false);

  // Manage Selected Customer Drawer/Modal
  const [selectedWa, setSelectedWa] = useState<string | null>(null);
  const [detail, setDetail] = useState<AdminCustomerDetailResponse | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'profile' | 'coins' | 'history'>('profile');

  // Profile edit state
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [blockReason, setBlockReason] = useState('');

  // Coin adjustment state
  const [adjustBucket, setAdjustBucket] = useState<'FREE' | 'REGULER' | 'CADANGAN'>('REGULER');
  const [adjustDelta, setAdjustDelta] = useState<number>(100);
  const [adjustReason, setAdjustReason] = useState('');
  const [unlimitedMonths, setUnlimitedMonths] = useState<number>(1);
  const [busyAction, setBusyAction] = useState(false);

  // Delete Customer Confirmation Modal
  const [deleteTarget, setDeleteTarget] = useState<AdminClientRow | null>(null);
  const [deletingCustomer, setDeletingCustomer] = useState(false);

  // Auto Prune >30 Days Inactive Customers Confirmation Modal
  const [showPruneModal, setShowPruneModal] = useState(false);
  const [pruningInactive, setPruningInactive] = useState(false);

  // WhatsApp Message Template Modal
  type WaTemplateId = 'lengkapi_data' | 'info_saldo' | 'pengingat_coin' | 'custom';
  const [waTarget, setWaTarget] = useState<AdminClientRow | null>(null);
  const [waTemplateId, setWaTemplateId] = useState<WaTemplateId>('lengkapi_data');
  const [waFieldName, setWaFieldName] = useState('');
  const [waFieldCity, setWaFieldCity] = useState('');
  const [waFieldNeed, setWaFieldNeed] = useState('');
  const [waMessage, setWaMessage] = useState('');
  const [waCopied, setWaCopied] = useState(false);

  const loadCustomers = useCallback(
    async (reset = true) => {
      setLoading(true);
      try {
        const res = await adminGetCustomers(token, search, filter, 20, reset ? 0 : offset);
        const list = Array.isArray(res?.customers) ? res.customers : [];
        setStats(res?.stats ?? null);
        if (reset) {
          setCustomers(list);
          setOffset(list.length);
        } else {
          setCustomers((prev) => [...prev, ...list]);
          setOffset((prev) => prev + list.length);
        }
        setHasMore(list.length === 20);
      } catch (err) {
        onAuthError(err);
      } finally {
        setLoading(false);
      }
    },
    [token, search, filter, offset, onAuthError]
  );

  useEffect(() => {
    loadCustomers(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const openCustomerDetail = async (noWa: string) => {
    setSelectedWa(noWa);
    setDrawerTab('profile');
    setDetailLoading(true);
    try {
      const res = await adminGetCustomerDetail(token, noWa);
      setDetail(res);
      setEditName(res?.customer?.customer_name || '');
      setEditEmail(res?.customer?.client_email || '');
      setEditNotes(res?.customer?.customer_notes || '');
      setBlockReason(res?.customer?.block_reason || '');
    } catch (err) {
      onAuthError(err);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    const norm = normalizeWhatsApp(newWa);
    if (!norm) {
      setFeedback({ type: 'error', text: 'Nomor HP/WA tidak valid. Wajib diawali 08 (10-14 digit).' });
      return;
    }
    const normEmail = normalizeClientEmail(newEmail);
    if (normEmail === null) {
      setFeedback({ type: 'error', text: 'Format alamat email tidak valid.' });
      return;
    }
    setSavingNew(true);
    setFeedback(null);
    try {
      await adminUpsertCustomer(token, norm, newName, newNotes, normEmail);
      setShowAddModal(false);
      setNewWa('');
      setNewEmail('');
      setNewName('');
      setNewNotes('');
      setFeedback({
        type: 'success',
        text: `Pelanggan ${formatWhatsAppDisplay(norm)} berhasil ditambahkan.`,
      });
      await loadCustomers(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan pelanggan.';
      if (msg.includes('UNAUTHORIZED_ADMIN_SESSION')) {
        onAuthError(err);
      } else {
        setFeedback({ type: 'error', text: msg });
      }
    } finally {
      setSavingNew(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWa || busyAction) return;
    const normEmail = normalizeClientEmail(editEmail);
    if (normEmail === null) {
      setFeedback({ type: 'error', text: 'Format alamat email tidak valid.' });
      return;
    }
    setBusyAction(true);
    setFeedback(null);
    try {
      await adminUpsertCustomer(token, selectedWa, editName, editNotes, normEmail);
      setFeedback({ type: 'success', text: 'Profil pelanggan berhasil diperbarui.' });
      await openCustomerDetail(selectedWa);
      await loadCustomers(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memperbarui profil pelanggan.';
      if (msg.includes('UNAUTHORIZED_ADMIN_SESSION')) {
        onAuthError(err);
      } else {
        setFeedback({ type: 'error', text: msg });
      }
    } finally {
      setBusyAction(false);
    }
  };

  const handleToggleBlock = async (c: AdminClientRow, customReason = '') => {
    if (busyAction) return;
    setBusyAction(true);
    try {
      await adminToggleClientBlock(
        token,
        c.no_wa,
        !c.is_blocked,
        !c.is_blocked ? customReason || 'Diblokir oleh Admin Server' : ''
      );
      setFeedback({
        type: 'success',
        text: `Status pelanggan ${formatWhatsAppDisplay(c.no_wa)} ${
          !c.is_blocked ? 'diblokir' : 'diaktifkan kembali'
        }.`,
      });
      if (selectedWa === c.no_wa) {
        await openCustomerDetail(c.no_wa);
      }
      await loadCustomers(true);
    } catch (err) {
      onAuthError(err);
    } finally {
      setBusyAction(false);
    }
  };

  const handleResetEmail = async (noWa: string) => {
    if (busyAction) return;
    setBusyAction(true);
    setFeedback(null);
    try {
      await adminResetClientEmail(token, noWa);
      setFeedback({
        type: 'success',
        text: `Ikatan email untuk ${formatWhatsAppDisplay(noWa)} berhasil direset. Pelanggan dapat menautkan email baru dari perangkat mana pun.`,
      });
      if (selectedWa === noWa) {
        await openCustomerDetail(noWa);
      }
      await loadCustomers(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal mereset email pelanggan.';
      if (msg.includes('UNAUTHORIZED_ADMIN_SESSION')) {
        onAuthError(err);
      } else {
        setFeedback({ type: 'error', text: msg });
      }
    } finally {
      setBusyAction(false);
    }
  };

  const handleAdjustCoins = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWa || busyAction || adjustDelta === 0) return;
    setBusyAction(true);
    try {
      await adminAdjustCustomerCoins(token, selectedWa, adjustBucket, adjustDelta, adjustReason);
      setAdjustReason('');
      setFeedback({
        type: 'success',
        text: `Saldo ${adjustBucket} pelanggan disesuaikan (${adjustDelta > 0 ? '+' : ''}${adjustDelta} coin).`,
      });
      await openCustomerDetail(selectedWa);
      await loadCustomers(true);
    } catch (err) {
      onAuthError(err);
    } finally {
      setBusyAction(false);
    }
  };

  const handleSetUnlimited = async (clear: boolean) => {
    if (!selectedWa || busyAction) return;
    setBusyAction(true);
    try {
      await adminSetCustomerUnlimited(token, selectedWa, unlimitedMonths, clear);
      setFeedback({
        type: 'success',
        text: clear
          ? 'Paket Unlimited pelanggan berhasil dicabut.'
          : `Paket Unlimited ${unlimitedMonths} bulan berhasil diaktifkan.`,
      });
      await openCustomerDetail(selectedWa);
      await loadCustomers(true);
    } catch (err) {
      onAuthError(err);
    } finally {
      setBusyAction(false);
    }
  };

  const composeWaMessage = (
    customer: AdminClientRow,
    templateId: 'lengkapi_data' | 'info_saldo' | 'pengingat_coin' | 'custom',
    fieldName: string,
    fieldCity: string,
    fieldNeed: string
  ): string => {
    const waDisplay = formatWhatsAppDisplay(customer.no_wa);
    const displayName = fieldName.trim() || customer.customer_name || 'Bapak/Ibu';
    const total = customer.coin_free + customer.coin_reguler + customer.coin_cadangan;
    const isUnl = Boolean(customer.unlimited_until && new Date(customer.unlimited_until) > new Date());
    const cityLine = fieldCity.trim() ? fieldCity.trim() : '[Isi Kota / Cabang]';
    const needLine = fieldNeed.trim()
      ? fieldNeed.trim()
      : 'Paket Coin / Unlimited yang diminati';

    if (templateId === 'lengkapi_data') {
      return [
        `Halo ${displayName}, kami dari Admin Mahika Tech (Server Koin).`,
        `Terima kasih telah mendaftar dengan nomor *${waDisplay}*.`,
        '',
        'Mohon kesediaannya untuk melengkapi data pelanggan berikut agar layanan & aktivasi akun Anda dapat diproses optimal:',
        `1. Nama Lengkap / Nama Usaha : ${fieldName.trim() || '[Isi Nama / Usaha]'}`,
        `2. Kota / Alamat Cabang      : ${cityLine}`,
        '3. Email Aktif               : [Isi Email Anda]',
        `4. Kebutuhan Layanan         : ${needLine}`,
        '',
        'Silakan balas pesan ini dengan data di atas. Terima kasih!',
      ].join('\n');
    }

    if (templateId === 'info_saldo') {
      return [
        `Halo ${displayName}, berikut informasi akun Mahika Tech (Server Koin) Anda (${waDisplay}):`,
        `- Status Akun : ${customer.is_blocked ? 'Diblokir' : isUnl ? 'Unlimited Aktif' : 'Aktif'}`,
        `- Saldo Free  : ${customer.coin_free} coin`,
        `- Saldo Reguler: ${customer.coin_reguler} coin`,
        `- Saldo Cadangan: ${customer.coin_cadangan} coin`,
        `- Total Saldo : ${total} coin`,
        isUnl && customer.unlimited_until
          ? `- Masa Unlimited: s/d ${formatJakartaDateTime(customer.unlimited_until)}`
          : '',
        fieldNeed.trim() ? `\nCatatan Admin: ${fieldNeed.trim()}` : '',
        '',
        'Jika memerlukan top up atau bantuan kendala aplikasi, silakan balas pesan ini.',
      ]
        .filter(Boolean)
        .join('\n');
    }

    if (templateId === 'pengingat_coin') {
      return [
        `Halo ${displayName}, kami informasikan saldo akun Mahika Tech (Server Koin) (${waDisplay}) saat ini tersisa *${total} coin*.`,
        fieldNeed.trim()
          ? `Rekomendasi: ${fieldNeed.trim()}`
          : 'Agar transaksi dan ekspor tetap berjalan lancar tanpa hambatan besok hari, silakan lakukan pengisian paket Coin atau aktivasi Unlimited melalui menu Pusat Coin di aplikasi.',
        '',
        'Hubungi kami jika membutuhkan bantuan pembayaran atau verifikasi cepat. Terima kasih.',
      ].join('\n');
    }

    return [
      `Halo ${displayName} (${waDisplay}),`,
      fieldNeed.trim() || 'Kami dari Admin Mahika Tech (Server Koin). Ada hal yang ingin kami konfirmasikan terkait akun Anda.',
    ].join('\n\n');
  };

  const openWaTemplateModal = (customer: AdminClientRow) => {
    const initialName = customer.customer_name || '';
    const initialCity = '';
    const initialNeed = customer.customer_notes || '';
    const defaultTpl: 'lengkapi_data' | 'info_saldo' | 'pengingat_coin' | 'custom' = 'lengkapi_data';

    setWaTarget(customer);
    setWaTemplateId(defaultTpl);
    setWaFieldName(initialName);
    setWaFieldCity(initialCity);
    setWaFieldNeed(initialNeed);
    setWaMessage(composeWaMessage(customer, defaultTpl, initialName, initialCity, initialNeed));
    setWaCopied(false);
  };

  const handleWaTemplateChange = (
    nextTpl: 'lengkapi_data' | 'info_saldo' | 'pengingat_coin' | 'custom'
  ) => {
    setWaTemplateId(nextTpl);
    if (waTarget) {
      setWaMessage(composeWaMessage(waTarget, nextTpl, waFieldName, waFieldCity, waFieldNeed));
    }
  };

  const handleWaFieldUpdate = (field: 'name' | 'city' | 'need', value: string) => {
    const nextName = field === 'name' ? value : waFieldName;
    const nextCity = field === 'city' ? value : waFieldCity;
    const nextNeed = field === 'need' ? value : waFieldNeed;
    if (field === 'name') setWaFieldName(value);
    if (field === 'city') setWaFieldCity(value);
    if (field === 'need') setWaFieldNeed(value);

    if (waTarget) {
      setWaMessage(composeWaMessage(waTarget, waTemplateId, nextName, nextCity, nextNeed));
    }
  };

  const handleCopyWaMessage = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setWaCopied(true);
      setTimeout(() => setWaCopied(false), 2000);
    } catch {
      setFeedback({ type: 'error', text: 'Gagal menyalin pesan ke clipboard.' });
    }
  };

  const handleConfirmDeleteCustomer = async () => {
    if (!deleteTarget || deletingCustomer) return;
    setDeletingCustomer(true);
    setFeedback(null);
    const targetWa = deleteTarget.no_wa;
    try {
      await adminDeleteCustomer(token, targetWa);
      setDeleteTarget(null);
      if (selectedWa === targetWa) {
        setSelectedWa(null);
        setDetail(null);
      }
      setFeedback({
        type: 'success',
        text: `Pelanggan ${formatWhatsAppDisplay(targetWa)} berhasil dihapus permanen.`,
      });
      await loadCustomers(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus pelanggan.';
      if (msg.includes('UNAUTHORIZED_ADMIN_SESSION')) {
        onAuthError(err);
      } else {
        setFeedback({ type: 'error', text: msg });
        setDeleteTarget(null);
      }
    } finally {
      setDeletingCustomer(false);
    }
  };

  const handleConfirmPruneInactive = async () => {
    if (pruningInactive) return;
    setPruningInactive(true);
    setFeedback(null);
    try {
      const res = await adminPruneInactiveCustomers(token, 30);
      setShowPruneModal(false);
      if (selectedWa && res.deleted_was.includes(selectedWa)) {
        setSelectedWa(null);
        setDetail(null);
      }
      setFeedback({
        type: 'success',
        text:
          res.deleted_count > 0
            ? `${res.deleted_count} pelanggan nonaktif (>30 hari tanpa transaksi) beserta seluruh data di database berhasil dihapus permanen.`
            : 'Tidak ditemukan pelanggan dengan riwayat >30 hari tanpa transaksi.',
      });
      await loadCustomers(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus pelanggan nonaktif >30 hari.';
      if (msg.includes('UNAUTHORIZED_ADMIN_SESSION')) {
        onAuthError(err);
      } else {
        setFeedback({ type: 'error', text: msg });
        setShowPruneModal(false);
      }
    } finally {
      setPruningInactive(false);
    }
  };

  const handleExportCsv = () => {
    const header = [
      'No_HP_WA',
      'Nama_Pelanggan',
      'Coin_Free',
      'Coin_Reguler',
      'Coin_Cadangan',
      'Cadangan_Terpakai',
      'Unit_Server_3Coin',
      'Unlimited_Until',
      'Stop_Next_Day',
      'Diblokir',
      'Email_Terhubung',
      'Catatan',
    ];
    const rows = customers.map((c) => [
      c.no_wa,
      `"${(c.customer_name || '').replace(/"/g, '""')}"`,
      c.coin_free,
      c.coin_reguler,
      c.coin_cadangan,
      c.cadangan_terpakai,
      c.server_purchase_units,
      c.unlimited_until || '-',
      c.stop_next_day ? 'YA' : 'TIDAK',
      c.is_blocked ? 'YA' : 'TIDAK',
      `"${(c.client_email || '-').replace(/"/g, '""')}"`,
      `"${(c.customer_notes || '').replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pelanggan_coinserver_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* KPI Pelanggan — Compact 2 Baris 1 Kolom Kecil */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        <button
          type="button"
          onClick={() => setFilter('ALL')}
          className={`flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${
            filter === 'ALL'
              ? 'border-blue-600 ring-2 ring-blue-600/15 bg-blue-50/30'
              : 'border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <p className="truncate text-[11px] font-semibold text-slate-500">Total Pelanggan</p>
          <div className="flex items-baseline justify-between gap-1.5">
            <p className="font-mono text-lg font-extrabold leading-none tabular-nums text-slate-900">
              {stats?.total_customers ?? 0}
            </p>
            <span className="truncate text-[10px] font-medium text-slate-400">terdaftar</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setFilter('UNLIMITED')}
          className={`flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${
            filter === 'UNLIMITED'
              ? 'border-blue-600 ring-2 ring-blue-600/15 bg-blue-50/30'
              : 'border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <p className="truncate text-[11px] font-semibold text-slate-500">Unlimited Aktif</p>
          <div className="flex items-baseline justify-between gap-1.5">
            <p className="font-mono text-lg font-extrabold leading-none tabular-nums text-blue-700">
              {stats?.active_unlimited ?? 0}
            </p>
            <span className="truncate text-[10px] font-medium text-slate-400">paket aktif</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setFilter('LOW_COIN')}
          className={`flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${
            filter === 'LOW_COIN'
              ? 'border-amber-600 ring-2 ring-amber-600/15 bg-amber-50/30'
              : 'border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <p className="truncate text-[11px] font-semibold text-slate-500">Saldo Menipis</p>
          <div className="flex items-baseline justify-between gap-1.5">
            <p className="font-mono text-lg font-extrabold leading-none tabular-nums text-amber-700">
              {stats?.low_coin_count ?? 0}
            </p>
            <span className="truncate text-[10px] font-medium text-slate-400">&le;15 coin</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setFilter('BLOCKED')}
          className={`flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${
            filter === 'BLOCKED'
              ? 'border-red-600 ring-2 ring-red-600/15 bg-red-50/30'
              : 'border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <p className="truncate text-[11px] font-semibold text-slate-500">Diblokir</p>
          <div className="flex items-baseline justify-between gap-1.5">
            <p className="font-mono text-lg font-extrabold leading-none tabular-nums text-red-600">
              {stats?.blocked_count ?? 0}
            </p>
            <span className="truncate text-[10px] font-medium text-slate-400">akses ditahan</span>
          </div>
        </button>

        <div className="col-span-2 flex w-full flex-col justify-between gap-1 rounded-xl border border-slate-200/90 bg-white px-3 py-2 sm:col-span-1">
          <p className="truncate text-[11px] font-semibold text-slate-500">Total Unit (3 Coin)</p>
          <div className="flex items-baseline justify-between gap-1.5">
            <p className="font-mono text-lg font-extrabold leading-none tabular-nums text-slate-900">
              {stats?.total_server_units ?? 0}
            </p>
            <span className="truncate text-[10px] font-medium text-slate-400">unit alokasi</span>
          </div>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-xl border p-3.5 text-xs font-medium ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Toolbar Pencarian, Filter & Aksi */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Manajemen Pelanggan Terpadu</h2>
            <p className="text-xs text-slate-500">
              Kelola profil pelanggan (format 08), sesuaikan coin manual teraudit, aktivasi unlimited, dan kontrol blokir.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={customers.length === 0}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Ekspor CSV
            </button>
            <button
              type="button"
              onClick={() => setShowPruneModal(true)}
              disabled={pruningInactive}
              title="Hapus otomatis pelanggan yang >30 hari tidak ada transaksi/penggunaan koin dan tidak terhubung paket Unlimited"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 whitespace-nowrap"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Hapus &gt;30 Hari Nonaktif
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Tambah Pelanggan
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadCustomers(true);
            }}
            className="flex flex-1 items-center gap-2"
          >
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari no. HP (08...), email, nama, atau catatan..."
                className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="min-h-[42px] rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
            >
              Cari
            </button>
            <button
              type="button"
              onClick={() => loadCustomers(true)}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0"
              aria-label="Segarkan daftar pelanggan"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Reload</span>
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'ALL', label: 'Semua' },
                { id: 'ACTIVE', label: 'Aktif' },
                { id: 'UNLIMITED', label: 'Unlimited' },
                { id: 'LOW_COIN', label: 'Saldo <=15' },
                { id: 'STOP_NEXT_DAY', label: 'Stop Besok' },
                { id: 'BLOCKED', label: 'Diblokir' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filter === f.id
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Daftar Pelanggan: Kartu Mobile (<md) + Tabel Desktop (md+) */}
        {customers.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-xs text-slate-500">
            Tidak ada pelanggan yang cocok dengan filter pencarian.
          </div>
        ) : (
          <>
            {/* Mobile Tap Cards */}
            <div className="space-y-3 md:hidden">
              {customers.map((c) => {
                const isUnl = Boolean(c.unlimited_until && new Date(c.unlimited_until) > new Date());
                const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
                return (
                  <div
                    key={c.no_wa}
                    className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {c.customer_name || 'Tanpa Nama'}
                        </p>
                        <p className="font-mono text-xs font-semibold text-blue-700">
                          {formatWhatsAppDisplay(c.no_wa)}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 text-xs font-bold ${
                          c.is_blocked
                            ? 'text-red-700'
                            : isUnl
                            ? 'text-blue-700'
                            : c.stop_next_day || total <= 15
                            ? 'text-amber-700'
                            : 'text-emerald-700'
                        }`}
                      >
                        {c.is_blocked
                          ? 'Diblokir'
                          : isUnl
                          ? 'Unlimited'
                          : c.stop_next_day
                          ? 'Stop Besok'
                          : total <= 15
                          ? `Menipis (${total})`
                          : 'Aktif'}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2 rounded-xl bg-slate-50 px-3 py-2 text-center font-mono">
                      <div>
                        <p className="text-[10px] font-sans text-slate-500">Free</p>
                        <p className="text-xs font-bold tabular-nums text-slate-900">{c.coin_free}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-sans text-slate-500">Reguler</p>
                        <p className="text-xs font-bold tabular-nums text-blue-700">{c.coin_reguler}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-sans text-slate-500">Cadangan</p>
                        <p className="text-xs font-bold tabular-nums text-slate-900">{c.coin_cadangan}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-sans text-slate-500">Unit</p>
                        <p className="text-xs font-bold tabular-nums text-slate-700">{c.server_purchase_units}</p>
                      </div>
                    </div>

                    {c.customer_notes && (
                      <p className="line-clamp-1 text-[11px] text-slate-500">{c.customer_notes}</p>
                    )}

                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="inline-flex min-w-0 items-center gap-1">
                        <Mail className="h-3 w-3 shrink-0 text-slate-400" />
                        {c.client_email ? (
                          <span className="truncate font-mono font-semibold text-slate-700">
                            {c.client_email}
                          </span>
                        ) : (
                          <span>Belum tertaut email · Bebas Device</span>
                        )}
                      </span>
                      {c.client_email && (
                        <button
                          type="button"
                          disabled={busyAction}
                          onClick={() => handleResetEmail(c.no_wa)}
                          className="inline-flex shrink-0 items-center gap-1 font-semibold text-blue-700 hover:underline disabled:opacity-50"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Reset
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => openCustomerDetail(c.no_wa)}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        Kelola
                      </button>
                      <button
                        type="button"
                        onClick={() => openWaTemplateModal(c)}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        aria-label={`Kirim WA ke ${formatWhatsAppDisplay(c.no_wa)}`}
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                        WA
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleBlock(c)}
                        className={`inline-flex min-h-[40px] items-center justify-center rounded-xl px-3 py-2 text-xs font-semibold ${
                          c.is_blocked
                            ? 'bg-slate-900 text-white'
                            : 'border border-amber-200 text-amber-800 hover:bg-amber-50'
                        }`}
                        aria-label={c.is_blocked ? 'Buka blokir' : 'Blokir'}
                      >
                        <Ban className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(c)}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                        aria-label={`Hapus pelanggan ${formatWhatsAppDisplay(c.no_wa)}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop High-Density Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[820px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Pelanggan & No. HP (08)</th>
                  <th className="py-2.5 px-3 text-right font-semibold">Free</th>
                  <th className="py-2.5 px-3 text-right font-semibold">Reguler</th>
                  <th className="py-2.5 px-3 text-right font-semibold">Cadangan</th>
                  <th className="py-2.5 px-3 text-right font-semibold">Hutang Cad.</th>
                  <th className="py-2.5 px-3 text-right font-semibold">Unit (3 Coin)</th>
                  <th className="py-2.5 px-3 font-semibold">Status</th>
                  <th className="py-2.5 pl-3 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((c) => {
                  const isUnl = Boolean(c.unlimited_until && new Date(c.unlimited_until) > new Date());
                  const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
                  return (
                    <tr key={c.no_wa} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-slate-900">
                          {c.customer_name || 'Tanpa Nama'}
                        </p>
                        <p className="font-mono text-xs text-blue-700">
                          {formatWhatsAppDisplay(c.no_wa)}
                        </p>
                        {c.customer_notes && (
                          <p className="mt-0.5 max-w-xs truncate text-[11px] text-slate-500">
                            {c.customer_notes}
                          </p>
                        )}
                        <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                          <Mail className="h-3 w-3 shrink-0 text-slate-400" />
                          {c.client_email ? (
                            <span className="font-mono text-slate-600">{c.client_email}</span>
                          ) : (
                            <span>Belum tertaut email · Bebas Device</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">{c.coin_free}</td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-blue-700">
                        {c.coin_reguler}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">{c.coin_cadangan}</td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-amber-700">
                        {c.cadangan_terpakai}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">
                        {c.server_purchase_units} ({c.used_coin_accumulator}/3)
                      </td>
                      <td className="py-3 px-3">
                        {c.is_blocked ? (
                          <span className="font-semibold text-red-700">Diblokir</span>
                        ) : isUnl ? (
                          <span className="font-semibold text-blue-700">Unlimited</span>
                        ) : c.stop_next_day ? (
                          <span className="font-semibold text-amber-700">Stop Besok</span>
                        ) : total <= 15 ? (
                          <span className="font-semibold text-amber-700">Menipis ({total})</span>
                        ) : (
                          <span className="font-semibold text-emerald-700">Aktif</span>
                        )}
                      </td>
                      <td className="py-3 pl-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openCustomerDetail(c.no_wa)}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-blue-700 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                          >
                            <SlidersHorizontal className="h-3 w-3" />
                            Kelola
                          </button>
                          <button
                            type="button"
                            onClick={() => openWaTemplateModal(c)}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                            title="Templat Pesan WhatsApp Pelanggan"
                          >
                            <MessageCircle className="h-3 w-3 text-emerald-700" />
                            WA
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleBlock(c)}
                            className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                              c.is_blocked
                                ? 'bg-slate-900 text-white hover:bg-slate-800'
                                : 'border border-amber-200 text-amber-800 hover:bg-amber-50'
                            }`}
                          >
                            <Ban className="h-3 w-3" />
                            {c.is_blocked ? 'Buka' : 'Blokir'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(c)}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap"
                            title="Hapus Pelanggan"
                            aria-label={`Hapus pelanggan ${formatWhatsAppDisplay(c.no_wa)}`}
                          >
                            <Trash2 className="h-3 w-3" />
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </>
        )}

        {hasMore && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => loadCustomers(false)}
              disabled={loading}
              className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {loading ? 'Memuat...' : 'Muat 20 Pelanggan Berikutnya'}
            </button>
          </div>
        )}
      </div>

      {/* Modal Tambah Pelanggan Baru */}
      <AnimatePresence>
        {showAddModal && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget && !savingNew) setShowAddModal(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-2xl"
            >
              <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Tambah Pelanggan Baru</h3>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            <form onSubmit={handleCreateCustomer} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Nomor HP / WA (Format 08xxxxxxxxxx)
                </label>
                <input
                  type="tel"
                  required
                  value={newWa}
                  onChange={(e) => setNewWa(e.target.value)}
                  placeholder="081234567890"
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Email Client (Opsional · 1 Email = 1 No HP)
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="kasir@toko.id"
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Nama Pelanggan / Usaha
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Contoh: Toko Berkah Mandiri"
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Catatan Internal CRM
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Wilayah, PIC, atau keterangan langganan"
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="min-h-[40px] rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingNew}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {savingNew ? 'Menyimpan...' : 'Simpan Pelanggan'}
                </button>
              </div>
            </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Drawer / Sheet Kelola Pelanggan Lengkap */}
      <AnimatePresence>
        {selectedWa && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget && !busyAction) {
                setSelectedWa(null);
                setDetail(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
            >
              <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 sm:px-6 sm:py-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Kelola Pelanggan · <span className="font-mono text-blue-700">{formatWhatsAppDisplay(selectedWa)}</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    {detail?.customer.customer_name || 'Pelanggan Terdaftar'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedWa(null);
                    setDetail(null);
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

            <div className="flex gap-1 border-b border-slate-200 bg-slate-50 px-6 py-2">
              {(
                [
                  { id: 'profile', label: 'Profil & Blokir' },
                  { id: 'coins', label: 'Saldo Coin & Unlimited' },
                  { id: 'history', label: 'Order & Riwayat Log' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setDrawerTab(t.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    drawerTab === t.id
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {detailLoading || !detail ? (
                <p className="py-10 text-center text-xs text-slate-500">Memuat detail pelanggan...</p>
              ) : (
                <>
                  {drawerTab === 'profile' && (
                    <div className="space-y-6">
                      <form onSubmit={handleSaveProfile} className="space-y-4">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-700">
                            Email Terhubung (1 Email = 1 No HP · Bebas Device)
                          </label>
                          <input
                            type="email"
                            value={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                            placeholder="Kosongkan untuk melepas ikatan email"
                            className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-700">
                            Nama Pelanggan / Toko
                          </label>
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-700">
                            Catatan CRM
                          </label>
                          <textarea
                            rows={3}
                            value={editNotes}
                            onChange={(e) => setEditNotes(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 p-3 text-sm"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={busyAction}
                          className="min-h-[42px] rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                        >
                          Simpan Profil Pelanggan
                        </button>
                      </form>

                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-2.5 min-w-0">
                            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900">
                                Kebijakan Akun (1 Email = 1 No HP · Bebas Device)
                              </p>
                              {detail.customer.client_email ? (
                                <p className="mt-0.5 break-all font-mono text-[11px] text-slate-700">
                                  Terhubung ke: <strong>{detail.customer.client_email}</strong>
                                  {detail.customer.email_bound_at
                                    ? ` · sejak ${formatJakartaDateTime(detail.customer.email_bound_at)}`
                                    : ''}
                                </p>
                              ) : (
                                <p className="mt-0.5 text-[11px] text-slate-500">
                                  Belum tertaut email. Otomatis mengikat email pertama saat client login/sinkron, bebas dipakai di perangkat mana pun.
                                </p>
                              )}
                            </div>
                          </div>
                          {detail.customer.client_email && (
                            <button
                              type="button"
                              disabled={busyAction}
                              onClick={() => handleResetEmail(detail.customer.no_wa)}
                              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 disabled:opacity-50"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              Reset Email
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="rounded-xl border border-red-200 bg-red-50/50 p-4 space-y-3">
                        <p className="text-xs font-bold text-red-950">Kontrol Akses & Blokir Pelanggan</p>
                        <input
                          type="text"
                          value={blockReason}
                          onChange={(e) => setBlockReason(e.target.value)}
                          placeholder="Alasan blokir (opsional, tampil ke client jika diblokir)"
                          className="min-h-[40px] w-full rounded-xl border border-red-200 bg-white px-3 text-xs"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={busyAction}
                              onClick={() => handleToggleBlock(detail.customer, blockReason)}
                              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white ${
                                detail.customer.is_blocked
                                  ? 'bg-slate-900 hover:bg-slate-800'
                                  : 'bg-amber-600 hover:bg-amber-700'
                              }`}
                            >
                              <Ban className="h-3.5 w-3.5" />
                              {detail.customer.is_blocked ? 'Aktifkan Kembali' : 'Blokir Pelanggan'}
                            </button>

                            <button
                              type="button"
                              disabled={busyAction}
                              onClick={() => setDeleteTarget(detail.customer)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Hapus Pelanggan
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => openWaTemplateModal(detail.customer)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                            Templat WA
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {drawerTab === 'coins' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                          <p className="text-[11px] text-slate-500">Coin Free</p>
                          <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                            {detail.customer.coin_free}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                          <p className="text-[11px] text-slate-500">Coin Reguler</p>
                          <p className="mt-1 font-mono text-xl font-bold text-blue-700">
                            {detail.customer.coin_reguler}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                          <p className="text-[11px] text-slate-500">Coin Cadangan</p>
                          <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                            {detail.customer.coin_cadangan}
                          </p>
                        </div>
                      </div>

                      <form
                        onSubmit={handleAdjustCoins}
                        className="space-y-3 rounded-xl border border-slate-200 p-4"
                      >
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                          <Coins className="h-4 w-4 text-blue-700" />
                          Penyesuaian Coin Manual (Tercatat di Log Audit)
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <select
                            value={adjustBucket}
                            onChange={(e) =>
                              setAdjustBucket(e.target.value as 'FREE' | 'REGULER' | 'CADANGAN')
                            }
                            className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold"
                          >
                            <option value="REGULER">Coin Reguler</option>
                            <option value="FREE">Coin Free</option>
                            <option value="CADANGAN">Coin Cadangan</option>
                          </select>
                          <input
                            type="number"
                            value={adjustDelta}
                            onChange={(e) => setAdjustDelta(Number(e.target.value))}
                            placeholder="+100 atau -50"
                            className="min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs font-mono"
                          />
                          <input
                            type="text"
                            value={adjustReason}
                            onChange={(e) => setAdjustReason(e.target.value)}
                            placeholder="Alasan (misal: Bonus / Koreksi)"
                            className="min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={busyAction || adjustDelta === 0}
                          className="min-h-[40px] rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                        >
                          Terapkan Penyesuaian Coin
                        </button>
                      </form>

                      <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50/40 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                            <InfinityIcon className="h-4 w-4 text-blue-700" />
                            Manajemen Paket Unlimited
                          </div>
                          <span className="font-mono text-xs text-blue-700">
                            {detail.customer.unlimited_until &&
                            new Date(detail.customer.unlimited_until) > new Date()
                              ? `Aktif s/d ${formatJakartaDateTime(detail.customer.unlimited_until)}`
                              : 'Tidak Aktif'}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={unlimitedMonths}
                            onChange={(e) => setUnlimitedMonths(Number(e.target.value))}
                            className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold"
                          >
                            <option value={1}>+1 Bulan Unlimited</option>
                            <option value={3}>+3 Bulan Unlimited</option>
                            <option value={6}>+6 Bulan Unlimited</option>
                            <option value={12}>+12 Bulan (1 Tahun)</option>
                          </select>
                          <button
                            type="button"
                            disabled={busyAction}
                            onClick={() => handleSetUnlimited(false)}
                            className="min-h-[40px] rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                          >
                            Aktifkan / Perpanjang
                          </button>
                          {detail.customer.unlimited_until &&
                            new Date(detail.customer.unlimited_until) > new Date() && (
                              <button
                                type="button"
                                disabled={busyAction}
                                onClick={() => handleSetUnlimited(true)}
                                className="min-h-[40px] rounded-xl border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                              >
                                Cabut Unlimited
                              </button>
                            )}
                        </div>
                      </div>
                    </div>
                  )}

                  {drawerTab === 'history' && (
                    <div className="space-y-5">
                      <div>
                        <h4 className="mb-2 text-xs font-bold text-slate-900">10 Order Terakhir</h4>
                        {detail.orders.length === 0 ? (
                          <p className="text-xs text-slate-500">Belum ada order dari pelanggan ini.</p>
                        ) : (
                          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                            {detail.orders.map((o) => (
                              <div key={o.id} className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                                <div>
                                  <span className="font-mono font-bold text-slate-900">{o.order_code}</span>
                                  <span className="mx-1.5 text-slate-300">·</span>
                                  <span className="text-slate-700">{o.package_name}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <span className="font-mono text-slate-600">
                                    {o.amount_idr > 0 ? formatIDR(o.amount_idr) : 'Nego'}
                                  </span>
                                  <span className="inline-flex items-center gap-1 font-bold text-blue-700">
                                    {o.status === 'APPROVED' && <CheckCircle2 className="h-3 w-3 text-emerald-700" />}
                                    {o.status}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div>
                        <h4 className="mb-2 text-xs font-bold text-slate-900">20 Mutasi Coin Terakhir</h4>
                        {detail.logs.length === 0 ? (
                          <p className="text-xs text-slate-500">Belum ada log mutasi.</p>
                        ) : (
                          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                            {detail.logs.map((l) => (
                              <div key={l.id} className="flex items-center justify-between px-3.5 py-2 text-xs">
                                <div>
                                  <span className="font-semibold text-slate-800">{l.tipe_mutasi}</span>
                                  <span className="mx-1.5 text-slate-300">·</span>
                                  <span className="font-mono text-slate-500">{l.referensi_kode}</span>
                                </div>
                                <div className="flex items-center gap-3 font-mono">
                                  <span
                                    className={
                                      l.perubahan_coin > 0
                                        ? 'font-semibold text-emerald-700'
                                        : l.perubahan_coin < 0
                                        ? 'font-semibold text-red-700'
                                        : 'text-blue-700'
                                    }
                                  >
                                    {l.perubahan_coin > 0 ? `+${l.perubahan_coin}` : l.perubahan_coin}
                                  </span>
                                  <span className="text-slate-500">Saldo: {l.saldo_setelah}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Templat Pesan WhatsApp Pelanggan */}
      <AnimatePresence>
        {waTarget && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setWaTarget(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
            >
              <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 sm:px-6 sm:py-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Templat Pesan WhatsApp</h3>
                  <p className="text-xs text-slate-500">
                    {waTarget.customer_name || 'Pelanggan'} ·{' '}
                    <span className="font-mono text-blue-700">
                      {formatWhatsAppDisplay(waTarget.no_wa)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWaTarget(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
                  aria-label="Tutup modal WhatsApp"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              <div>
                <p className="mb-1.5 text-xs font-semibold text-slate-700">Pilih Jenis Templat</p>
                <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
                  {(
                    [
                      { id: 'lengkapi_data', label: 'Lengkapi Data' },
                      { id: 'info_saldo', label: 'Info Saldo' },
                      { id: 'pengingat_coin', label: 'Pengingat Coin' },
                      { id: 'custom', label: 'Pesan Bebas' },
                    ] as const
                  ).map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleWaTemplateChange(tpl.id)}
                      className={`min-h-[34px] flex-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                        waTemplateId === tpl.id
                          ? 'bg-blue-700 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                    Nama / Usaha Pelanggan
                  </label>
                  <input
                    type="text"
                    value={waFieldName}
                    onChange={(e) => handleWaFieldUpdate('name', e.target.value)}
                    placeholder="Contoh: Toko Berkah Jaya"
                    className="min-h-[38px] w-full rounded-xl border border-slate-300 px-3 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                    Kota / Cabang (Opsional)
                  </label>
                  <input
                    type="text"
                    value={waFieldCity}
                    onChange={(e) => handleWaFieldUpdate('city', e.target.value)}
                    placeholder="Contoh: Surabaya / Cabang Timur"
                    className="min-h-[38px] w-full rounded-xl border border-slate-300 px-3 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                  Data / Kebutuhan yang Diisikan ke Pesan
                </label>
                <input
                  type="text"
                  value={waFieldNeed}
                  onChange={(e) => handleWaFieldUpdate('need', e.target.value)}
                  placeholder="Contoh: Paket 1.200 Coin atau Unlimited 3 Bulan"
                  className="min-h-[38px] w-full rounded-xl border border-slate-300 px-3 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">
                    Pratinjau & Edit Pesan WhatsApp
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setWaMessage(
                        composeWaMessage(waTarget, waTemplateId, waFieldName, waFieldCity, waFieldNeed)
                      )
                    }
                    className="text-[11px] font-semibold text-blue-700 hover:underline"
                  >
                    Reset Templat
                  </button>
                </div>
                <textarea
                  rows={8}
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-3 text-xs leading-relaxed text-slate-800 focus:border-blue-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4">
              <button
                type="button"
                onClick={handleCopyWaMessage}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
              >
                {waCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" />
                    Pesan Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Salin Pesan
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  openExternalWhatsApp(buildWhatsAppLink(waTarget.no_wa, waMessage))
                }
                disabled={!waMessage.trim()}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5" />
                Kirim WhatsApp
                <ExternalLink className="h-3 w-3" />
              </button>
            </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Konfirmasi Hapus Pelanggan */}
      <AnimatePresence>
        {deleteTarget && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget && !deletingCustomer) setDeleteTarget(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-2xl"
            >
              <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-slate-900">Hapus Pelanggan Permanen?</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Anda akan menghapus data pelanggan{' '}
                    <span className="font-semibold text-slate-900">
                      {deleteTarget.customer_name || 'Tanpa Nama'}
                    </span>{' '}
                    (<span className="font-mono font-semibold text-blue-700">{formatWhatsAppDisplay(deleteTarget.no_wa)}</span>).
                  </p>
                  <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-medium text-red-800">
                    Seluruh saldo coin ({deleteTarget.coin_free + deleteTarget.coin_reguler + deleteTarget.coin_cadangan} coin), riwayat order, dan log mutasi pelanggan ini akan ikut terhapus permanen dan tidak dapat dikembalikan.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={deletingCustomer}
                  onClick={() => setDeleteTarget(null)}
                  className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="button"
                  disabled={deletingCustomer}
                  onClick={handleConfirmDeleteCustomer}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {deletingCustomer ? 'Menghapus...' : 'Ya, Hapus Permanen'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Konfirmasi Hapus Otomatis Pelanggan Nonaktif >30 Hari */}
      <AnimatePresence>
        {showPruneModal && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget && !pruningInactive) setShowPruneModal(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-2xl"
            >
              <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-slate-900">
                    Hapus Pelanggan Nonaktif (&gt;30 Hari)?
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Sistem akan memindai database dan menghapus otomatis semua pelanggan yang sudah terdaftar lebih dari <strong>30 hari</strong>, tidak memiliki transaksi atau penggunaan koin, serta <strong>tidak terhubung ke paket Unlimited</strong> dalam 30 hari terakhir.
                  </p>
                  <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-medium text-red-800">
                    Seluruh data di database untuk pelanggan tersebut (profil pelanggan, saldo coin, riwayat order, dan log mutasi) ikut terhapus permanen.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={pruningInactive}
                  onClick={() => setShowPruneModal(false)}
                  className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="button"
                  disabled={pruningInactive}
                  onClick={handleConfirmPruneInactive}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {pruningInactive ? 'Memproses...' : 'Hapus Pelanggan >30 Hari'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
