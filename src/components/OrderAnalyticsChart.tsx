import { BarChart3, CalendarDays, Coins, TrendingUp } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import type { OrderChartBucket } from '../lib/types';
import { formatIDR } from '../lib/wa';

interface OrderAnalyticsChartProps {
  weeklyOrders: OrderChartBucket[];
  monthlyOrders: OrderChartBucket[];
}

type Granularity = 'weekly' | 'monthly';
type MetricMode = 'orders' | 'revenue';

function formatCompactIdr(amount: number): string {
  if (amount <= 0) return '0';
  if (amount >= 1_000_000) {
    const val = amount / 1_000_000;
    return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)}jt`;
  }
  if (amount >= 1_000) {
    return `${Math.round(amount / 1_000)}rb`;
  }
  return String(amount);
}

export const OrderAnalyticsChart: React.FC<OrderAnalyticsChartProps> = ({
  weeklyOrders,
  monthlyOrders,
}) => {
  const [granularity, setGranularity] = useState<Granularity>('weekly');
  const [metricMode, setMetricMode] = useState<MetricMode>('orders');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);

  const buckets = granularity === 'weekly' ? weeklyOrders : monthlyOrders;

  const summary = useMemo(() => {
    return buckets.reduce(
      (acc, b) => ({
        total: acc.total + b.total,
        approved: acc.approved + b.approved,
        pending: acc.pending + b.pending,
        other: acc.other + b.other,
        revenue: acc.revenue + b.revenue_idr,
      }),
      { total: 0, approved: 0, pending: 0, other: 0, revenue: 0 }
    );
  }, [buckets]);

  const approvalRate = useMemo(() => {
    if (summary.total === 0) return 0;
    return Math.round((summary.approved / summary.total) * 100);
  }, [summary]);

  const activeIndex = useMemo(() => {
    if (buckets.length === 0) return null;
    if (hoveredIdx !== null && buckets[hoveredIdx]) return hoveredIdx;
    if (pinnedIdx !== null && buckets[pinnedIdx]) return pinnedIdx;
    return buckets.length - 1;
  }, [buckets, hoveredIdx, pinnedIdx]);

  const activeBucket = activeIndex !== null ? buckets[activeIndex] ?? null : null;

  // SVG coordinate layout
  const SVG_W = 800;
  const SVG_H = 290;
  const PAD_L = metricMode === 'revenue' ? 54 : 38;
  const PAD_R = 22;
  const PAD_T = 30;
  const PAD_B = 42;
  const PLOT_W = SVG_W - PAD_L - PAD_R;
  const PLOT_H = SVG_H - PAD_T - PAD_B;

  const yAxisMax = useMemo(() => {
    if (metricMode === 'revenue') {
      const rawMax = Math.max(100_000, ...buckets.map((b) => b.revenue_idr || 0));
      const magnitude = Math.pow(10, Math.floor(Math.log10(rawMax)));
      const normalized = rawMax / magnitude;
      let nice = 1;
      if (normalized <= 1.2) nice = 1.2;
      else if (normalized <= 2) nice = 2;
      else if (normalized <= 4) nice = 4;
      else if (normalized <= 8) nice = 8;
      else nice = 10;
      return Math.ceil((nice * magnitude) / 4) * 4;
    }

    const rawMax = Math.max(4, ...buckets.map((b) => b.total));
    const step = Math.ceil(rawMax / 4);
    return step * 4;
  }, [buckets, metricMode]);

  const yTicks = useMemo(() => {
    return [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
      const value = Math.round(yAxisMax * ratio);
      const y = PAD_T + PLOT_H - ratio * PLOT_H;
      return {
        value,
        label: metricMode === 'revenue' ? formatCompactIdr(value) : String(value),
        y,
      };
    });
  }, [yAxisMax, PLOT_H, metricMode]);

  const slotWidth = buckets.length > 0 ? PLOT_W / buckets.length : PLOT_W;
  const barWidth =
    metricMode === 'revenue'
      ? Math.min(34, Math.max(16, Math.floor(slotWidth * 0.42)))
      : Math.min(20, Math.max(10, Math.floor(slotWidth * 0.23)));
  const barGap = 4;

  const getY = (val: number) => PAD_T + PLOT_H - (Math.max(0, val) / yAxisMax) * PLOT_H;

  const trendPoints = useMemo(() => {
    return buckets.map((b, i) => {
      const cx = PAD_L + i * slotWidth + slotWidth / 2;
      const metricVal = metricMode === 'revenue' ? b.revenue_idr : b.total;
      const cy = getY(metricVal);
      return { x: cx, y: cy, value: metricVal };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [buckets, slotWidth, yAxisMax, metricMode, PAD_L]);

  const smoothLinePath = useMemo(() => {
    if (trendPoints.length === 0) return '';
    if (trendPoints.length === 1) return `M ${trendPoints[0].x} ${trendPoints[0].y}`;
    let d = `M ${trendPoints[0].x.toFixed(1)} ${trendPoints[0].y.toFixed(1)}`;
    for (let i = 0; i < trendPoints.length - 1; i++) {
      const p0 = trendPoints[i];
      const p1 = trendPoints[i + 1];
      const midX = ((p0.x + p1.x) / 2).toFixed(1);
      d += ` C ${midX} ${p0.y.toFixed(1)}, ${midX} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }
    return d;
  }, [trendPoints]);

  const areaPath = useMemo(() => {
    if (!smoothLinePath || trendPoints.length === 0) return '';
    const baseY = (PAD_T + PLOT_H).toFixed(1);
    const first = trendPoints[0];
    const last = trendPoints[trendPoints.length - 1];
    return `${smoothLinePath} L ${last.x.toFixed(1)} ${baseY} L ${first.x.toFixed(1)} ${baseY} Z`;
  }, [smoothLinePath, trendPoints, PLOT_H]);

  const handleGranularityChange = (next: Granularity) => {
    setGranularity(next);
    setHoveredIdx(null);
    setPinnedIdx(null);
  };

  return (
    <section
      aria-label="Grafik Analitik Order Mingguan dan Bulanan"
      className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs"
    >
      {/* Executive Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 bg-linear-to-r from-slate-50/80 via-white to-blue-50/30 px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white shadow-xs">
            <BarChart3 className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold tracking-tight text-slate-900">
              Analitik Order & Performa Omzet
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {granularity === 'weekly'
                ? 'Agregasi 8 minggu terakhir (Senin–Minggu WIB)'
                : 'Rekapitulasi performa 6 bulan terakhir (WIB)'}
              <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
              <span>Tingkat Approve {approvalRate}%</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Metric Switcher: Order vs Omzet */}
          <div
            role="group"
            aria-label="Mode Metrik Grafik"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100/90 p-1"
          >
            <button
              type="button"
              onClick={() => setMetricMode('orders')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                metricMode === 'orders'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              Order
            </button>
            <button
              type="button"
              onClick={() => setMetricMode('revenue')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                metricMode === 'revenue'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Coins className="h-3.5 w-3.5" />
              Omzet
            </button>
          </div>

          {/* Period Switcher: Mingguan vs Bulanan */}
          <div
            role="tablist"
            aria-label="Periode Grafik Order"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100/90 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={granularity === 'weekly'}
              onClick={() => handleGranularityChange('weekly')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                granularity === 'weekly'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              Per Minggu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={granularity === 'monthly'}
              onClick={() => handleGranularityChange('monthly')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                granularity === 'monthly'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Per Bulan
            </button>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {/* Compact Inline Summary Figures */}
        <div className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">
              {granularity === 'weekly' ? 'Total 8 Minggu' : 'Total 6 Bulan'}
            </p>
            <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-slate-900">
              {summary.total} Order
            </p>
          </div>
          <div className="rounded-xl border border-blue-200/70 bg-blue-50/40 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-blue-700">Order Disetujui</p>
            <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-blue-800">
              {summary.approved} Order
            </p>
          </div>
          <div className="rounded-xl border border-red-200/70 bg-red-50/40 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-red-700">Pending / Batal</p>
            <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-red-700">
              {summary.pending} · {summary.other}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">Total Omzet</p>
            <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-slate-900">
              {formatIDR(summary.revenue)}
            </p>
          </div>
        </div>

        {/* Interactive SVG Canvas */}
        <div className="relative w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="h-auto min-w-[540px] w-full select-none"
            role="img"
            aria-label={`Grafik ${metricMode === 'revenue' ? 'omzet' : 'order'} ${
              granularity === 'weekly' ? 'mingguan' : 'bulanan'
            }`}
          >
            <defs>
              <linearGradient id="csExecAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.18" />
                <stop offset="70%" stopColor="#3B82F6" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="csExecRevAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#0F172A" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="csApprovedBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
              <linearGradient id="csRevenueBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E3A8A" />
              </linearGradient>
              <linearGradient id="csPendingBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#F87171" />
              </linearGradient>
            </defs>

            {/* Horizontal hairline gridlines & Y ticks */}
            {yTicks.map((tick) => (
              <g key={tick.value}>
                <line
                  x1={PAD_L}
                  y1={tick.y}
                  x2={SVG_W - PAD_R}
                  y2={tick.y}
                  stroke={tick.value === 0 ? '#CBD5E1' : '#E2E8F0'}
                  strokeDasharray={tick.value === 0 ? undefined : '4 4'}
                  strokeWidth="1"
                />
                <text
                  x={PAD_L - 10}
                  y={tick.y + 4}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[10.5px]"
                >
                  {tick.label}
                </text>
              </g>
            ))}

            {/* Soft gradient area under trend curve */}
            {areaPath && (
              <path
                d={areaPath}
                fill={metricMode === 'revenue' ? 'url(#csExecRevAreaGrad)' : 'url(#csExecAreaGrad)'}
              />
            )}

            {/* Bucket columns, bars & X-axis labels */}
            {buckets.map((bucket, idx) => {
              const slotX = PAD_L + idx * slotWidth;
              const centerX = slotX + slotWidth / 2;
              const isActive = activeIndex === idx;
              const baseBottom = PAD_T + PLOT_H;

              if (metricMode === 'revenue') {
                const revH =
                  bucket.revenue_idr > 0
                    ? Math.max(6, (bucket.revenue_idr / yAxisMax) * PLOT_H)
                    : 0;
                return (
                  <g
                    key={bucket.key}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => setPinnedIdx(idx)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={slotX + 4}
                      y={PAD_T - 8}
                      width={Math.max(12, slotWidth - 8)}
                      height={PLOT_H + 14}
                      rx={10}
                      fill={isActive ? '#EFF6FF' : 'transparent'}
                      opacity={isActive ? 0.8 : 0}
                    />
                    {revH > 0 && (
                      <rect
                        x={centerX - barWidth / 2}
                        y={baseBottom - revH}
                        width={barWidth}
                        height={revH}
                        rx={6}
                        fill="url(#csRevenueBarGrad)"
                        opacity={isActive ? 1 : 0.82}
                      />
                    )}
                    {isActive && bucket.revenue_idr > 0 && (
                      <text
                        x={centerX}
                        y={Math.max(14, baseBottom - revH - 12)}
                        textAnchor="middle"
                        className="fill-slate-900 font-mono text-[10.5px] font-bold"
                      >
                        {formatCompactIdr(bucket.revenue_idr)}
                      </text>
                    )}
                    <text
                      x={centerX}
                      y={SVG_H - 13}
                      textAnchor="middle"
                      className={`font-mono text-[11px] ${
                        isActive ? 'fill-blue-700 font-bold' : 'fill-slate-500 font-medium'
                      }`}
                    >
                      {bucket.label}
                    </text>
                  </g>
                );
              }

              const approvedH =
                bucket.approved > 0 ? Math.max(5, (bucket.approved / yAxisMax) * PLOT_H) : 0;
              const pendingAndOther = bucket.pending + bucket.other;
              const secondaryH =
                pendingAndOther > 0 ? Math.max(5, (pendingAndOther / yAxisMax) * PLOT_H) : 0;
              const pendingH =
                pendingAndOther > 0 ? (bucket.pending / pendingAndOther) * secondaryH : 0;
              const otherH = secondaryH - pendingH;

              const approvedX = centerX - barWidth - barGap / 2;
              const secondaryX = centerX + barGap / 2;
              const topPointY = getY(bucket.total);

              return (
                <g
                  key={bucket.key}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setPinnedIdx(idx)}
                  className="cursor-pointer"
                >
                  {/* Active vertical highlight band */}
                  <rect
                    x={slotX + 4}
                    y={PAD_T - 8}
                    width={Math.max(12, slotWidth - 8)}
                    height={PLOT_H + 14}
                    rx={10}
                    fill={isActive ? '#EFF6FF' : 'transparent'}
                    opacity={isActive ? 0.8 : 0}
                  />

                  {/* Bar 1: Approved Orders */}
                  {approvedH > 0 && (
                    <rect
                      x={approvedX}
                      y={baseBottom - approvedH}
                      width={barWidth}
                      height={approvedH}
                      rx={4.5}
                      fill="url(#csApprovedBarGrad)"
                      opacity={isActive ? 1 : 0.85}
                    />
                  )}

                  {/* Bar 2: Other + Pending */}
                  {otherH > 0 && (
                    <rect
                      x={secondaryX}
                      y={baseBottom - secondaryH}
                      width={barWidth}
                      height={otherH}
                      rx={4}
                      fill="#CBD5E1"
                      opacity={isActive ? 0.95 : 0.75}
                    />
                  )}
                  {pendingH > 0 && (
                    <rect
                      x={secondaryX}
                      y={baseBottom - pendingH}
                      width={barWidth}
                      height={pendingH}
                      rx={4}
                      fill="url(#csPendingBarGrad)"
                      opacity={isActive ? 1 : 0.9}
                    />
                  )}

                  {/* Peak count label */}
                  {isActive && bucket.total > 0 && (
                    <text
                      x={centerX}
                      y={Math.max(14, topPointY - 12)}
                      textAnchor="middle"
                      className="fill-blue-700 font-mono text-[11px] font-bold"
                    >
                      {bucket.total}
                    </text>
                  )}

                  {/* X-axis label */}
                  <text
                    x={centerX}
                    y={SVG_H - 13}
                    textAnchor="middle"
                    className={`font-mono text-[11px] ${
                      isActive ? 'fill-blue-700 font-bold' : 'fill-slate-500 font-medium'
                    }`}
                  >
                    {bucket.label}
                  </text>
                </g>
              );
            })}

            {/* Smooth Spline Overlay */}
            {smoothLinePath && (
              <path
                d={smoothLinePath}
                fill="none"
                stroke={metricMode === 'revenue' ? '#1D4ED8' : '#0F172A'}
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none"
              />
            )}

            {/* Data Nodes */}
            {trendPoints.map((pt, idx) => {
              const isActive = activeIndex === idx;
              return (
                <g key={buckets[idx]?.key || idx} className="pointer-events-none">
                  {isActive && (
                    <circle cx={pt.x} cy={pt.y} r={8.5} fill="#1D4ED8" fillOpacity={0.16} />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isActive ? 4.5 : 3}
                    fill={isActive ? '#1D4ED8' : '#FFFFFF'}
                    stroke={metricMode === 'revenue' ? '#1D4ED8' : '#0F172A'}
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend + Interactive Inspector Strip */}
        <div className="mt-4 flex flex-col gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
          {metricMode === 'orders' ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-2.5 w-2.5 rounded-xs bg-blue-700" />
                Disetujui
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-2.5 w-2.5 rounded-xs bg-red-600" />
                Pending
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-300" />
                Batal / Exp
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-0.5 w-4 rounded-full bg-slate-900" />
                Tren Total
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-900" />
                Omzet Disetujui
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-0.5 w-4 rounded-full bg-blue-700" />
                Kurva Pertumbuhan
              </span>
            </div>
          )}

          {activeBucket && (
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
              <span className="font-semibold text-slate-900">{activeBucket.range_label}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono tabular-nums text-slate-700">
                Total <strong className="text-slate-900">{activeBucket.total}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono tabular-nums text-blue-700">
                Approve <strong>{activeBucket.approved}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono tabular-nums text-red-700">
                Pending <strong>{activeBucket.pending}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono font-bold tabular-nums text-slate-900">
                {formatIDR(activeBucket.revenue_idr)}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
