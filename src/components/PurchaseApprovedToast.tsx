import { CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import type { ApprovedPurchaseNotice } from '../lib/orderNotice';

interface PurchaseApprovedToastProps {
  notice: ApprovedPurchaseNotice | null;
  onClose: () => void;
}

export const PurchaseApprovedToast: React.FC<PurchaseApprovedToastProps> = ({ notice, onClose }) => {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!notice || paused) return;
    const timer = window.setTimeout(() => {
      onClose();
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [notice, paused, onClose]);

  const benefitText = (() => {
    if (!notice) return '';
    if (notice.package_type === 'UNLIMITED' || notice.package_type === 'NEGO') {
      const months = notice.duration_months || 1;
      return `Paket Unlimited ${months} Bulan telah aktif`;
    }
    if (notice.coin_amount && notice.coin_amount > 0) {
      return `+${notice.coin_amount.toLocaleString('id-ID')} Coin Reguler ditambahkan`;
    }
    return 'Saldo akun Anda telah diperbarui otomatis';
  })();

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          key={notice.order_code}
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          role="status"
          aria-live="polite"
          className="fixed bottom-4 inset-x-4 z-50 sm:left-auto sm:bottom-6 sm:right-6 sm:w-[390px]"
        >
          <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-white p-4 shadow-xl shadow-slate-900/10">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
                <CheckCircle2 className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-bold tracking-tight text-slate-900">
                    Pembelian Berhasil
                  </h3>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup notifikasi pembelian berhasil"
                    className="-mr-1 -mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-0.5 text-xs font-semibold text-emerald-700">{benefitText}</p>

                <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500">
                  {notice.package_name && <span className="font-medium text-slate-700">{notice.package_name}</span>}
                  {notice.package_name && <span aria-hidden="true">·</span>}
                  <span className="font-mono text-slate-600">{notice.order_code}</span>
                  {typeof notice.total_coins === 'number' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-blue-700 tabular-nums">
                        Saldo {notice.total_coins.toLocaleString('id-ID')} Coin
                      </span>
                    </>
                  )}
                </p>
              </div>
            </div>

            {!paused && (
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 9, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
                className="absolute inset-x-0 bottom-0 h-[2.5px] bg-emerald-600/80"
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
