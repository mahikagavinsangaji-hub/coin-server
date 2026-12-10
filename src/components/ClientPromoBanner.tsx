import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  fetchActivePackages,
  readClientCloudSnapshot,
  subscribeClientCloudSync,
} from '../lib/api';
import type { CoinPackage } from '../lib/types';

interface ClientPromoBannerProps {
  onSelectPromoPackage: (pkg: CoinPackage) => void;
}

const PROMO_LAST_SHOWN_PREFIX = 'mahika_promo_last_shown_';
const TIMED_PROMO_WINDOW_MS = 30_000; // Durasi tampil 30 detik untuk promo terjadwal

function readLastShownMs(pkgId: string): number {
  try {
    return Number(localStorage.getItem(`${PROMO_LAST_SHOWN_PREFIX}${pkgId}`) || '0') || 0;
  } catch {
    return 0;
  }
}

function writeLastShownMs(pkgId: string, ms: number): void {
  try {
    localStorage.setItem(`${PROMO_LAST_SHOWN_PREFIX}${pkgId}`, String(ms));
  } catch {
    // Abaikan jika storage terbatas
  }
}

export const ClientPromoBanner: React.FC<ClientPromoBannerProps> = ({ onSelectPromoPackage }) => {
  const [promoPackages, setPromoPackages] = useState<CoinPackage[]>(() => {
    const snap = readClientCloudSnapshot();
    const list = Array.isArray(snap?.packages) ? snap.packages : [];
    return list.filter((p) => p.is_active && Boolean(p.promo_active) && Boolean(p.promo_poster_url));
  });

  // Menyimpan batas waktu tampil untuk paket promo berjadwal (promo_interval_minutes > 0)
  const visibleUntilRef = useRef<Record<string, number>>({});
  const [tick, setTick] = useState(0);

  const evaluateSchedule = useCallback((packages: CoinPackage[]) => {
    const now = Date.now();
    let changed = false;

    for (const pkg of packages) {
      const intervalMins = Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0);
      if (intervalMins <= 0) continue;

      const until = visibleUntilRef.current[pkg.id] || 0;
      if (until > now) continue;

      if (until > 0 && until <= now) {
        visibleUntilRef.current[pkg.id] = 0;
        changed = true;
      }

      const lastShown = readLastShownMs(pkg.id);
      const intervalMs = intervalMins * 60_000;
      if (!lastShown || now - lastShown >= intervalMs) {
        visibleUntilRef.current[pkg.id] = now + TIMED_PROMO_WINDOW_MS;
        writeLastShownMs(pkg.id, now);
        changed = true;
      }
    }

    if (changed) {
      setTick((t) => t + 1);
    }
  }, []);

  const loadPromoPackages = useCallback(
    async (forceRefresh = false) => {
      try {
        const pkgs = await fetchActivePackages(forceRefresh);
        const list = (Array.isArray(pkgs) ? pkgs : []).filter(
          (p) => p.is_active && Boolean(p.promo_active) && Boolean(p.promo_poster_url)
        );
        setPromoPackages(list);
        evaluateSchedule(list);
      } catch {
        const snap = readClientCloudSnapshot();
        if (snap && Array.isArray(snap.packages)) {
          const list = snap.packages.filter(
            (p) => p.is_active && Boolean(p.promo_active) && Boolean(p.promo_poster_url)
          );
          setPromoPackages(list);
          evaluateSchedule(list);
        }
      }
    },
    [evaluateSchedule]
  );

  useEffect(() => {
    void loadPromoPackages(false);
    const unsub = subscribeClientCloudSync((payload) => {
      if (payload.event === 'CONFIG_UPDATED') {
        // Reset window tampilan sementara agar perubahan interval admin langsung terasa
        visibleUntilRef.current = {};
      }
      void loadPromoPackages(payload.event === 'CONFIG_UPDATED');
    });
    return () => {
      unsub();
    };
  }, [loadPromoPackages]);

  useEffect(() => {
    evaluateSchedule(promoPackages);
    const timer = window.setInterval(() => {
      evaluateSchedule(promoPackages);
      setTick((t) => t + 1);
    }, 5_000);
    return () => window.clearInterval(timer);
  }, [promoPackages, evaluateSchedule]);

  const visiblePackages = useMemo(() => {
    const now = Date.now();
    return promoPackages.filter((pkg) => {
      const intervalMins = Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0);
      if (intervalMins <= 0) return true;
      return (visibleUntilRef.current[pkg.id] || 0) > now;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [promoPackages, tick]);

  const hasOnlyTimedPromos = useMemo(
    () =>
      visiblePackages.length > 0 &&
      visiblePackages.every((p) => Math.max(Math.trunc(Number(p.promo_interval_minutes) || 0), 0) > 0),
    [visiblePackages]
  );

  const handleDismissTimedPromos = () => {
    const now = Date.now();
    for (const pkg of visiblePackages) {
      const intervalMins = Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0);
      if (intervalMins > 0) {
        visibleUntilRef.current[pkg.id] = 0;
        writeLastShownMs(pkg.id, now);
      }
    }
    setTick((t) => t + 1);
  };

  if (visiblePackages.length === 0) return null;

  // Ulangi daftar poster minimal 6 item agar loop berjalan mulus dari kanan ke kiri tanpa celah
  const baseSequence: CoinPackage[] = [];
  const minItems = 6;
  while (baseSequence.length < minItems) {
    baseSequence.push(...visiblePackages);
  }
  const marqueeItems = [...baseSequence, ...baseSequence];

  return (
    <div
      role="region"
      aria-label="Notifikasi Poster Promosi Paket"
      className="promo-marquee-container relative w-full overflow-hidden border-t border-slate-200 bg-slate-900 py-1.5"
    >
      <div className="promo-marquee-track items-center gap-3 px-2">
        {marqueeItems.map((pkg, idx) => (
          <button
            key={`${pkg.id}-${idx}`}
            type="button"
            onClick={() => onSelectPromoPackage(pkg)}
            title={`Klik untuk beli ${pkg.name}`}
            aria-label={`Promosi ${pkg.name} - Klik untuk menuju pembelian paket`}
            className="group relative shrink-0 overflow-hidden rounded-lg ring-1 ring-white/20 transition-transform hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <img
              src={pkg.promo_poster_url}
              alt={`Poster Promosi ${pkg.name}`}
              referrerPolicy="no-referrer"
              className="block h-11 w-auto max-w-[240px] object-cover sm:h-12 sm:max-w-[280px]"
            />
          </button>
        ))}
      </div>

      {hasOnlyTimedPromos && (
        <button
          type="button"
          onClick={handleDismissTimedPromos}
          aria-label="Tutup sementara banner promosi"
          title="Tutup sementara hingga jadwal berikutnya"
          className="absolute right-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/80 text-white/90 ring-1 ring-white/25 hover:bg-slate-800"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};
