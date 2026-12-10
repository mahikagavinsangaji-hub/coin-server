import {
  AlertTriangle,
  ArrowRight,
  Ban,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coins,
  Infinity as InfinityIcon,
  Search,
  TrendingUp,
  Unlock,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  adminGetDashboard,
  adminGetDashboardMetricItems,
  adminToggleClientBlock,
} from '../lib/api';
import type {
  AdminClientRow,
  AdminDashboardResponse,
  CoinOrder,
  DashboardMetricKey,
} from '../lib/types';
import { formatIDR, formatJakartaDateTime, formatWhatsAppDisplay } from '../lib/wa';
import type { AdminTab } from './AdminServerConsole';
import { OrderAnalyticsChart } from './OrderAnalyticsChart';

interface AdminDashboardViewProps {
  token: string;
  refreshTrigger: number;
  processingOrderId: string | null;
  onApproveOrder: (orderId: string) => Promise<void>;
  onRejectOrder: (orderId: string) => Promise<void>;
  onOpenTab: (tab: AdminTab, filterPending?: boolean) => void;
  onPendingCountSync?: (count: number) => void;
  onAuthError: (err: unknown) => void;
}

interface KpiCardConfig {
  key: DashboardMetricKey;
  title: string;
  value: number;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: 'blue' | 'emerald' | 'amber' | 'red' | 'slate';
}

function isUnlimitedActive(client: AdminClientRow): boolean {
  return Boolean(
    client.unlimited_until && new Date(client.unlimited_until).getTime() > Date.now()
  );
}

function getTotalCoins(client: AdminClientRow): number {
  return client.coin_free + client.coin_reguler + client.coin_cadangan;
}

const METRIC_META: Record<
  DashboardMetricKey,
  { title: string; kind: 'clients' | 'orders'; targetTab: AdminTab }
> = {
  active_customers: {
    title: 'Daftar Pelanggan Aktif',
    kind: 'clients',
    targetTab: 'customers',
  },
  active_unlimited: {
    title: 'Daftar Pelanggan Unlimited Aktif',
    kind: 'clients',
    targetTab: 'customers',
  },
  low_coin: {
    title: 'Daftar Pelanggan Coin Menipis (<= 15)',
    kind: 'clients',
    targetTab: 'customers',
  },
  pending_orders: {
    title: 'Daftar Order Menunggu Persetujuan (Pending)',
    kind: 'orders',
    targetTab: 'orders',
  },
  approved_orders: {
    title: 'Daftar Order Disetujui (Approved)',
    kind: 'orders',
    targetTab: 'orders',
  },
  blocked_stopped: {
    title: 'Daftar Pelanggan Terblokir / Stop H+1',
    kind: 'clients',
    targetTab: 'customers',
  },
};

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  token,
  refreshTrigger,
  processingOrderId,
  onApproveOrder,
  onRejectOrder,
  onOpenTab,
  onPendingCountSync,
  onAuthError,
}) => {
  const [data, setData] = useState<AdminDashboardResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedMetric, setSelectedMetric] = useState<DashboardMetricKey | null>(null);
  const [listLoading, setListLoading] = useState<boolean>(false);
  const [lazyClients, setLazyClients] = useState<Record<string, AdminClientRow[]>>({});
  const [lazyOrders, setLazyOrders] = useState<Record<string, CoinOrder[]>>({});

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [unblockingWa, setUnblockingWa] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const drilldownContainerRef = useRef<HTMLDivElement | null>(null);

  const loadDashboard = useCallback(
    async (forceRefresh = false) => {
      setLoading(true);
      setLoadError(null);
      try {
        const res = await adminGetDashboard(token, forceRefresh);
        setData(res);
        setLazyClients({});
        setLazyOrders({});
        onPendingCountSync?.(res?.stats?.pending_orders_count ?? 0);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Gagal memuat ringkasan dashboard.';
        if (msg.includes('UNAUTHORIZED_ADMIN_SESSION')) {
          onAuthError(err);
        } else {
          setLoadError(msg);
        }
      } finally {
        setLoading(false);
      }
    },
    [token, onPendingCountSync, onAuthError]
  );

  useEffect(() => {
    loadDashboard(refreshTrigger > 0);
  }, [loadDashboard, refreshTrigger]);

  useEffect(() => {
    if (!selectedMetric) return;
    const handlePointerDown = (event: PointerEvent) => {
      const container = drilldownContainerRef.current;
      if (container && !container.contains(event.target as Node)) {
        setSelectedMetric(null);
        setSearchQuery('');
        setActionMsg(null);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [selectedMetric]);

  const handleToggleMetric = async (metric: DashboardMetricKey) => {
    setSearchQuery('');
    setActionMsg(null);
    if (selectedMetric === metric) {
      setSelectedMetric(null);
      return;
    }

    setSelectedMetric(metric);
    if (!data) return;

    const meta = METRIC_META[metric];
    const dataClients = Array.isArray(data.clients) ? data.clients : [];
    const dataOrders = Array.isArray(data.recent_orders) ? data.recent_orders : [];
    if (meta.kind === 'clients') {
      if (dataClients.length === 0 && !lazyClients[metric]) {
        setListLoading(true);
        try {
          const res = await adminGetDashboardMetricItems(token, metric);
          setLazyClients((prev) => ({
            ...prev,
            [metric]: Array.isArray(res?.clients) ? res.clients : [],
          }));
        } catch (err) {
          onAuthError(err);
        } finally {
          setListLoading(false);
        }
      }
    } else if (dataOrders.length === 0 && !lazyOrders[metric]) {
      setListLoading(true);
      try {
        const res = await adminGetDashboardMetricItems(token, metric);
        setLazyOrders((prev) => ({
          ...prev,
          [metric]: Array.isArray(res?.orders) ? res.orders : [],
        }));
      } catch (err) {
        onAuthError(err);
      } finally {
        setListLoading(false);
      }
    }
  };

  const handleUnblockClient = async (noWa: string) => {
    if (unblockingWa) return;
    setUnblockingWa(noWa);
    setActionMsg(null);
    try {
      await adminToggleClientBlock(token, noWa, false, '');
      setActionMsg({
        type: 'success',
        text: `Akses client ${formatWhatsAppDisplay(noWa)} berhasil dibuka kembali.`,
      });
      await loadDashboard(true);
    } catch (err) {
      onAuthError(err);
    } finally {
      setUnblockingWa(null);
    }
  };

  const kpiCards: KpiCardConfig[] = useMemo(() => {
    const s = data?.stats;
    if (!s) return [];
    return [
      {
        key: 'active_customers',
        title: 'Pelanggan Aktif',
        value: s.active_customers,
        hint: `dr ${s.total_customers} akun`,
        icon: Users,
        tone: 'blue',
      },
      {
        key: 'active_unlimited',
        title: 'Unlimited Aktif',
        value: s.active_unlimited,
        hint: 'paket berjalan',
        icon: InfinityIcon,
        tone: 'emerald',
      },
      {
        key: 'low_coin',
        title: 'Coin Menipis',
        value: s.low_coin_count,
        hint: 'saldo <= 15',
        icon: Coins,
        tone: 'amber',
      },
      {
        key: 'pending_orders',
        title: 'Order Pending',
        value: s.pending_orders_count,
        hint: s.pending_orders_count > 0 ? 'perlu approve' : 'antrean kosong',
        icon: Clock,
        tone: 'red',
      },
      {
        key: 'approved_orders',
        title: 'Order Disetujui',
        value: s.approved_orders_count,
        hint: formatIDR(s.approved_revenue_idr),
        icon: TrendingUp,
        tone: 'blue',
      },
      {
        key: 'blocked_stopped',
        title: 'Terblokir / Stop',
        value: s.blocked_or_stopped_count,
        hint: 'dibatasi / H+1',
        icon: Ban,
        tone: 'slate',
      },
    ];
  }, [data]);

  const filteredClients: AdminClientRow[] = useMemo(() => {
    if (!data || !selectedMetric) return [];
    const meta = METRIC_META[selectedMetric];
    if (meta.kind !== 'clients') return [];

    const dataClients = Array.isArray(data.clients) ? data.clients : [];
    let list = dataClients.length > 0 ? dataClients : lazyClients[selectedMetric] || [];
    switch (selectedMetric) {
      case 'active_customers':
        list = list.filter((c) => !c.is_blocked && !c.stop_next_day);
        break;
      case 'active_unlimited':
        list = list.filter((c) => isUnlimitedActive(c));
        break;
      case 'low_coin':
        list = list.filter((c) => !isUnlimitedActive(c) && getTotalCoins(c) <= 15);
        break;
      case 'blocked_stopped':
        list = list.filter((c) => c.is_blocked || c.stop_next_day);
        break;
      default:
        break;
    }

    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((c) => {
      const wa = c.no_wa || '';
      return (
        wa.toLowerCase().includes(q) ||
        formatWhatsAppDisplay(wa).toLowerCase().includes(q) ||
        (c.customer_name || '').toLowerCase().includes(q)
      );
    });
  }, [data, selectedMetric, searchQuery, lazyClients]);

  const filteredOrders: CoinOrder[] = useMemo(() => {
    if (!data || !selectedMetric) return [];
    const meta = METRIC_META[selectedMetric];
    if (meta.kind !== 'orders') return [];

    const dataOrders = Array.isArray(data.recent_orders) ? data.recent_orders : [];
    const source = dataOrders.length > 0 ? dataOrders : lazyOrders[selectedMetric] || [];
    const targetStatus = selectedMetric === 'pending_orders' ? 'PENDING' : 'APPROVED';
    const list = source.filter((o) => o.status === targetStatus);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((o) => {
      const wa = o.no_wa || '';
      return (
        (o.order_code || '').toLowerCase().includes(q) ||
        (o.package_name || '').toLowerCase().includes(q) ||
        wa.toLowerCase().includes(q) ||
        formatWhatsAppDisplay(wa).toLowerCase().includes(q)
      );
    });
  }, [data, selectedMetric, searchQuery, lazyOrders]);

  const toneClasses: Record<
    KpiCardConfig['tone'],
    { iconBox: string; activeRing: string; valueText: string }
  > = {
    blue: {
      iconBox: 'bg-blue-50 text-blue-700',
      activeRing: 'border-blue-600 ring-2 ring-blue-600/15 bg-blue-50/30',
      valueText: 'text-slate-900',
    },
    emerald: {
      iconBox: 'bg-emerald-50 text-emerald-700',
      activeRing: 'border-emerald-600 ring-2 ring-emerald-600/15 bg-emerald-50/30',
      valueText: 'text-slate-900',
    },
    amber: {
      iconBox: 'bg-amber-50 text-amber-700',
      activeRing: 'border-amber-600 ring-2 ring-amber-600/15 bg-amber-50/30',
      valueText: 'text-slate-900',
    },
    red: {
      iconBox: 'bg-red-50 text-red-600',
      activeRing: 'border-red-600 ring-2 ring-red-600/15 bg-red-50/30',
      valueText: 'text-red-700',
    },
    slate: {
      iconBox: 'bg-slate-100 text-slate-700',
      activeRing: 'border-slate-700 ring-2 ring-slate-700/15 bg-slate-50',
      valueText: 'text-slate-900',
    },
  };

  if (loading && !data) {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="h-[58px] rounded-xl border border-slate-200 bg-white px-3 py-2" />
          ))}
        </div>
        <div className="h-80 rounded-2xl border border-slate-200 bg-white p-6" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {loadError && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-xs font-medium text-red-900">{loadError}</p>
          <button
            type="button"
            onClick={() => loadDashboard(true)}
            className="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-red-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700 whitespace-nowrap shrink-0"
          >
            Muat Ulang Dashboard
          </button>
        </div>
      )}

      {/* Compact Clickable KPI Strip — 2 Kolom Mobile, 3 Tablet, 6 Desktop + Panel Drill-Down */}
      <div ref={drilldownContainerRef} className="space-y-4">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          const isSelected = selectedMetric === card.key;
          const tone = toneClasses[card.tone];
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => handleToggleMetric(card.key)}
              aria-expanded={isSelected}
              className={`group flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-2.5 py-2 text-left transition-all sm:px-3 ${
                isSelected
                  ? tone.activeRing
                  : 'border-slate-200/90 hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <p className="min-w-0 truncate text-[10.5px] font-semibold text-slate-600 sm:text-[11px]">
                  {card.title}
                </p>
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-md sm:h-5 sm:w-5 ${tone.iconBox}`}
                >
                  <Icon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-1">
                <p
                  className={`font-mono text-base font-extrabold leading-none tracking-tight tabular-nums sm:text-lg ${tone.valueText}`}
                >
                  {card.value}
                </p>
                <span className="inline-flex min-w-0 items-center gap-0.5 text-[10px] font-medium text-slate-400">
                  <span className="hidden truncate sm:inline">{card.hint}</span>
                  <ChevronRight
                    className={`h-3 w-3 shrink-0 transition-transform ${
                      isSelected
                        ? 'rotate-90 text-blue-700'
                        : 'text-slate-300 group-hover:text-blue-700'
                    }`}
                  />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Lazy Drill-Down List Panel */}
      <AnimatePresence mode="wait">
        {selectedMetric && (
          <motion.section
            key={selectedMetric}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            aria-label={METRIC_META[selectedMetric].title}
            className="rounded-2xl border border-blue-200 bg-white p-5"
          >
            <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                    {METRIC_META[selectedMetric].title}
                  </h3>
                  {!listLoading && (
                    <span className="font-mono text-xs font-bold tabular-nums text-blue-700">
                      (
                      {METRIC_META[selectedMetric].kind === 'clients'
                        ? filteredClients.length
                        : filteredOrders.length}
                      )
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  Data daftar ditarik sesuai metrik yang dipilih untuk menghemat egress.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 sm:w-52 sm:flex-initial">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari WA, nama, kode..."
                    className="min-h-[36px] w-full rounded-xl border border-slate-300 bg-slate-50 pl-8 pr-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenTab(
                      METRIC_META[selectedMetric].targetTab,
                      selectedMetric === 'pending_orders'
                    )
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <span>Kelola Penuh</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMetric(null)}
                  aria-label="Tutup daftar detail"
                  className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {actionMsg && (
              <div
                role="status"
                className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                  actionMsg.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {actionMsg.text}
              </div>
            )}

            {listLoading ? (
              <div className="py-8 text-center text-xs font-medium text-slate-500">
                Memuat daftar detail...
              </div>
            ) : METRIC_META[selectedMetric].kind === 'clients' ? (
              filteredClients.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                  Tidak ada data pelanggan yang cocok dengan filter ini.
                </div>
              ) : (
                <div className="mt-2 divide-y divide-slate-100">
                  {filteredClients.map((client) => {
                    const isUnl = isUnlimitedActive(client);
                    const totalCoins = getTotalCoins(client);
                    return (
                      <div
                        key={client.no_wa}
                        className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">
                              {client.customer_name || 'Pelanggan Tanpa Nama'}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="font-mono text-xs font-semibold text-blue-700">
                              {formatWhatsAppDisplay(client.no_wa)}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            {isUnl ? (
                              <span className="font-semibold text-emerald-700">
                                Unlimited s/d {formatJakartaDateTime(client.unlimited_until)}
                              </span>
                            ) : (
                              <span className="font-mono tabular-nums text-slate-700">
                                Total Saldo: <strong>{totalCoins} Coin</strong> (Free{' '}
                                {client.coin_free} · Reg {client.coin_reguler} · Cad{' '}
                                {client.coin_cadangan})
                              </span>
                            )}
                            {client.is_blocked && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-red-700">
                                  Diblokir{client.block_reason ? ` (${client.block_reason})` : ''}
                                </span>
                              </>
                            )}
                            {client.stop_next_day && !client.is_blocked && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                                  <AlertTriangle className="h-3 w-3" />
                                  Stop H+1 Aktif
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {client.is_blocked && (
                            <button
                              type="button"
                              disabled={unblockingWa === client.no_wa}
                              onClick={() => handleUnblockClient(client.no_wa)}
                              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60 whitespace-nowrap"
                            >
                              <Unlock className="h-3.5 w-3.5" />
                              {unblockingWa === client.no_wa ? 'Membuka...' : 'Buka Blokir'}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenTab('customers')}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                          >
                            Kelola Client
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            ) : filteredOrders.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                Tidak ada data order yang cocok dengan filter ini.
              </div>
            ) : (
              <div className="mt-2 divide-y divide-slate-100">
                {filteredOrders.map((ord) => {
                  const isBusy = processingOrderId === ord.id;
                  const isPending = ord.status === 'PENDING';
                  return (
                    <div
                      key={ord.id}
                      className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm font-bold text-slate-900">
                            {ord.order_code}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="text-xs font-semibold text-blue-700">
                            {ord.package_name}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="font-mono text-xs font-bold tabular-nums text-slate-800">
                            {ord.amount_idr > 0 ? formatIDR(ord.amount_idr) : 'Nego WA'}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono text-slate-700">
                            WA: {formatWhatsAppDisplay(ord.no_wa)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{formatJakartaDateTime(ord.created_at)}</span>
                        </div>
                      </div>

                      {isPending ? (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => onApproveOrder(ord.id)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60 whitespace-nowrap"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {isBusy ? 'Memproses...' : 'Setujui'}
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => onRejectOrder(ord.id)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:opacity-60 whitespace-nowrap"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Tolak
                          </button>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Disetujui
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
      </div>

      {/* Weekly & Monthly Order Analytics Chart */}
      {data && (
        <OrderAnalyticsChart
          weeklyOrders={Array.isArray(data.weekly_orders) ? data.weekly_orders : []}
          monthlyOrders={Array.isArray(data.monthly_orders) ? data.monthly_orders : []}
        />
      )}
    </div>
  );
};
