import {
  Ban,
  CheckCircle2,
  Coins,
  Download,
  ExternalLink,
  Infinity as InfinityIcon,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  UserPlus,
  X,
} from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import {
  adminAdjustCustomerCoins,
  adminGetCustomerDetail,
  adminGetCustomers,
  adminSetCustomerUnlimited,
  adminToggleClientBlock,
  adminUpsertCustomer,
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
  const [editNotes, setEditNotes] = useState('');
  const [blockReason, setBlockReason] = useState('');

  // Coin adjustment state
  const [adjustBucket, setAdjustBucket] = useState<'FREE' | 'REGULER' | 'CADANGAN'>('REGULER');
  const [adjustDelta, setAdjustDelta] = useState<number>(100);
  const [adjustReason, setAdjustReason] = useState('');
  const [unlimitedMonths, setUnlimitedMonths] = useState<number>(1);
  const [busyAction, setBusyAction] = useState(false);

  const loadCustomers = useCallback(
    async (reset = true) => {
      setLoading(true);
      try {
        const res = await adminGetCustomers(token, search, filter, 20, reset ? 0 : offset);
        setStats(res.stats);
        if (reset) {
          setCustomers(res.customers);
          setOffset(res.customers.length);
        } else {
          setCustomers((prev) => [...prev, ...res.customers]);
          setOffset((prev) => prev + res.customers.length);
        }
        setHasMore(res.customers.length === 20);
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
      setEditName(res.customer.customer_name || '');
      setEditNotes(res.customer.customer_notes || '');
      setBlockReason(res.customer.block_reason || '');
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
    setSavingNew(true);
    setFeedback(null);
    try {
      await adminUpsertCustomer(token, norm, newName, newNotes);
      setShowAddModal(false);
      setNewWa('');
      setNewName('');
      setNewNotes('');
      setFeedback({
        type: 'success',
        text: `Pelanggan ${formatWhatsAppDisplay(norm)} berhasil ditambahkan.`,
      });
      await loadCustomers(true);
    } catch (err) {
      onAuthError(err);
    } finally {
      setSavingNew(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWa || busyAction) return;
    setBusyAction(true);
    try {
      await adminUpsertCustomer(token, selectedWa, editName, editNotes);
      setFeedback({ type: 'success', text: 'Profil pelanggan berhasil diperbarui.' });
      await openCustomerDetail(selectedWa);
      await loadCustomers(true);
    } catch (err) {
      onAuthError(err);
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
      {/* KPI Pelanggan */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total Pelanggan</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">
            {stats?.total_customers ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Unlimited Aktif</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-blue-700">
            {stats?.active_unlimited ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Saldo Menipis (&le;15)</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-amber-700">
            {stats?.low_coin_count ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Diblokir</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-red-600">
            {stats?.blocked_count ?? 0}
          </p>
        </div>
        <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-4 sm:col-span-1">
          <p className="text-xs text-slate-500">Total Unit (3 Coin)</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">
            {stats?.total_server_units ?? 0}
          </p>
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
                placeholder="Cari no. HP (08...), nama, atau catatan..."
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
              className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-slate-700 hover:bg-slate-50"
              aria-label="Segarkan daftar pelanggan"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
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

        {/* Tabel Pelanggan */}
        {customers.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-xs text-slate-500">
            Tidak ada pelanggan yang cocok dengan filter pencarian.
          </div>
        ) : (
          <div className="overflow-x-auto">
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
                            onClick={() =>
                              openExternalWhatsApp(
                                buildWhatsAppLink(
                                  c.no_wa,
                                  `Halo ${c.customer_name || c.no_wa}, info akun CoinServer Hub Anda (${c.no_wa}): Total coin saat ini ${total}.`
                                )
                              )
                            }
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                            title="Chat WhatsApp Pelanggan"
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
                                : 'border border-red-200 text-red-700 hover:bg-red-50'
                            }`}
                          >
                            <Ban className="h-3 w-3" />
                            {c.is_blocked ? 'Buka' : 'Blokir'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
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
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Tambah Pelanggan Baru</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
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
          </div>
        </div>
      )}

      {/* Drawer / Modal Kelola Pelanggan Lengkap */}
      {selectedWa && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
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
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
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

                      <div className="rounded-xl border border-red-200 bg-red-50/50 p-4 space-y-3">
                        <p className="text-xs font-bold text-red-950">Kontrol Akses & Blokir Pelanggan</p>
                        <input
                          type="text"
                          value={blockReason}
                          onChange={(e) => setBlockReason(e.target.value)}
                          placeholder="Alasan blokir (opsional, tampil ke client jika diblokir)"
                          className="min-h-[40px] w-full rounded-xl border border-red-200 bg-white px-3 text-xs"
                        />
                        <div className="flex items-center justify-between gap-3">
                          <button
                            type="button"
                            disabled={busyAction}
                            onClick={() => handleToggleBlock(detail.customer, blockReason)}
                            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white ${
                              detail.customer.is_blocked
                                ? 'bg-slate-900 hover:bg-slate-800'
                                : 'bg-red-600 hover:bg-red-700'
                            }`}
                          >
                            <Ban className="h-3.5 w-3.5" />
                            {detail.customer.is_blocked ? 'Aktifkan Kembali Pelanggan' : 'Blokir Pelanggan Ini'}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              openExternalWhatsApp(
                                buildWhatsAppLink(
                                  detail.customer.no_wa,
                                  `Halo ${detail.customer.customer_name || detail.customer.no_wa}, kami dari Admin CoinServer Hub.`
                                )
                              )
                            }
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                            Hubungi via WA
                            <ExternalLink className="h-3 w-3" />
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
          </div>
        </div>
      )}
    </div>
  );
};
