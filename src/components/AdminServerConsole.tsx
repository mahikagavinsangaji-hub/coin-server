import { App as CapacitorApp } from '@capacitor/app';
import {
  AlertTriangle,
  Bell,
  BellRing,
  CheckCircle2,
  Clock,
  KeyRound,
  Package,
  Plus,
  QrCode,
  RefreshCw,
  ShieldAlert,
  Upload,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  adminApproveOrder,
  adminChangeCredentials,
  adminExpireStaleOrders,
  adminGetOrders,
  adminGetOverview,
  adminManagePackage,
  adminRejectOrder,
  adminUpdateSettings,
  compressPromoPosterToDataUrl,
  compressQrImageToDataUrl,
  ensureDailyKeepalivePing,
  getLastKeepalivePingInfo,
  subscribeAdminNewOrders,
  type ServerKeepaliveStatus,
} from '../lib/api';
import {
  dispatchApkAndBrowserOrderNotification,
  getNotificationPermissionState,
  getNotificationPermissionStateAsync,
  initAndroidNotificationChannel,
  playOrderAlertSound,
  requestOrderNotificationPermission,
  subscribeAndroidNotificationTap,
  vibrateOrderAlert,
  type NotificationPermissionState,
} from '../lib/notifications';
import { isCapacitorNative, isSupabaseReady } from '../lib/supabaseClient';
import {
  computePackagePricing,
  type AdminOverviewResponse,
  type AdminSession,
  type CoinOrder,
  type CoinPackage,
  type OrderStatus,
  type PackageType,
  type ServerSettings,
} from '../lib/types';
import { formatIDR, formatJakartaDateTime, formatWhatsAppDisplay } from '../lib/wa';
import { AdminConnectionsView } from './AdminConnectionsView';
import { AdminCustomersView } from './AdminCustomersView';
import { AdminDashboardView } from './AdminDashboardView';

export type AdminTab =
  | 'dashboard'
  | 'orders'
  | 'connections'
  | 'customers'
  | 'packages'
  | 'settings';

interface AdminServerConsoleProps {
  session: AdminSession;
  initialTab?: AdminTab;
  onTabChange?: (tab: AdminTab) => void;
  onPendingCountChange?: (count: number) => void;
  onSessionExpired: () => void;
}


export const AdminServerConsole: React.FC<AdminServerConsoleProps> = ({
  session,
  initialTab = 'dashboard',
  onTabChange,
  onPendingCountChange,
  onSessionExpired,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [dashboardRefreshTick, setDashboardRefreshTick] = useState(0);
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [orders, setOrders] = useState<CoinOrder[]>([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'ALL'>('ALL');
  const [ordersOffset, setOrdersOffset] = useState(0);
  const [hasMoreOrders, setHasMoreOrders] = useState(false);

  const [loading, setLoading] = useState(true);
  const [processingOrderId, setProcessingOrderId] = useState<string | null>(null);
  const [expiringOrders, setExpiringOrders] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [settingsForm, setSettingsForm] = useState<ServerSettings | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [qrSizeNote, setQrSizeNote] = useState<string>('');

  const [oldPassword, setOldPassword] = useState('');
  const [newUsername, setNewUsername] = useState(session.username);
  const [newPassword, setNewPassword] = useState('');
  const [savingCreds, setSavingCreds] = useState(false);

  const [editingPkg, setEditingPkg] = useState<CoinPackage | null>(null);
  const [serviceFeeInput, setServiceFeeInput] = useState<string>('');
  const [taxInput, setTaxInput] = useState<string>('');
  const [discountInput, setDiscountInput] = useState<string>('');
  const [pkgQrNote, setPkgQrNote] = useState<string>('');
  const [pkgPosterNote, setPkgPosterNote] = useState<string>('');
  const [pkgPosterMeta, setPkgPosterMeta] = useState<{
    width: number;
    height: number;
    sizeKb: number;
  } | null>(null);
  const [promoIntervalInput, setPromoIntervalInput] = useState<string>('');
  const [promoIntervalUnit, setPromoIntervalUnit] = useState<'MINUTES' | 'HOURS'>('MINUTES');
  const [savingPkg, setSavingPkg] = useState(false);

  const [popupOrder, setPopupOrder] = useState<CoinOrder | null>(null);
  const [notifPerm, setNotifPerm] = useState<NotificationPermissionState>(
    getNotificationPermissionState
  );
  const [keepaliveStatus, setKeepaliveStatus] = useState<ServerKeepaliveStatus | null>(
    getLastKeepalivePingInfo
  );
  const [pingingKeepalive, setPingingKeepalive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cs_admin_sound_enabled') !== '0';
    } catch {
      return true;
    }
  });

  const pollTimerRef = useRef<number | null>(null);
  const knownPendingIdsRef = useRef<Set<string> | null>(null);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    try {
      localStorage.setItem('cs_admin_sound_enabled', soundEnabled ? '1' : '0');
    } catch {
      // Abaikan pada WebView terbatas
    }
  }, [soundEnabled]);

  const [orderSummary, setOrderSummary] = useState({
    total: 0,
    approved: 0,
    closed: 0,
    revenueIdr: 0,
  });

  useEffect(() => {
    onPendingCountChange?.(pendingCount);
    document.title =
      pendingCount > 0
        ? `(${pendingCount}) Order Masuk · Mahika Tech (Server Koin)`
        : 'Mahika Tech (Server Koin) — Server Koin & Aplikasi Client';
    return () => {
      document.title = 'Mahika Tech (Server Koin) — Server Koin & Aplikasi Client';
    };
  }, [pendingCount, onPendingCountChange]);

  useEffect(() => {
    if (!popupOrder) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopupOrder(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [popupOrder]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const switchTab = (tab: AdminTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  const handleAuthError = useCallback(
    (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan server.';
      if (msg.includes('UNAUTHORIZED_ADMIN_SESSION')) {
        onSessionExpired();
        return;
      }
      setFeedback({ type: 'error', text: msg });
    },
    [onSessionExpired]
  );

  const processIncomingPendingOrders = useCallback(
    (candidateOrders: CoinOrder[], totalPending: number, filterUsed: OrderStatus | 'ALL') => {
      const safeCandidateOrders = Array.isArray(candidateOrders) ? candidateOrders : [];
      const pendingList = safeCandidateOrders.filter((o) => o?.status === 'PENDING');
      // Jika filter aktif bukan ALL/PENDING, jangan hapus cache ID yang sudah diketahui kecuali pending = 0
      if (totalPending === 0) {
        knownPendingIdsRef.current = new Set();
        setPopupOrder((prev) => (prev ? null : prev));
        return;
      }
      if (filterUsed !== 'ALL' && filterUsed !== 'PENDING') {
        return;
      }

      if (knownPendingIdsRef.current === null) {
        knownPendingIdsRef.current = new Set(pendingList.map((o) => o.id));
        if (pendingList.length > 0) {
          const newest = pendingList[0];
          setPopupOrder(newest);
          if (soundEnabledRef.current) playOrderAlertSound();
          vibrateOrderAlert();
          dispatchApkAndBrowserOrderNotification(newest, totalPending);
        }
        return;
      }

      const newlyArrived = pendingList.filter((o) => !knownPendingIdsRef.current!.has(o.id));
      knownPendingIdsRef.current = new Set(pendingList.map((o) => o.id));

      if (newlyArrived.length > 0) {
        const newest = newlyArrived[0];
        setPopupOrder(newest);
        if (soundEnabledRef.current) playOrderAlertSound();
        vibrateOrderAlert();
        dispatchApkAndBrowserOrderNotification(newest, totalPending);
      }
    },
    []
  );

  const loadData = useCallback(
    async (filter = statusFilter, resetOffset = true) => {
      setLoading(true);
      try {
        const [ov, ordRes] = await Promise.all([
          adminGetOverview(session.token),
          adminGetOrders(session.token, filter, 20, resetOffset ? 0 : ordersOffset),
        ]);
        const safeOverview: AdminOverviewResponse = {
          pending_count: Number(ov?.pending_count || 0),
          total_server_purchase_units: Number(ov?.total_server_purchase_units || 0),
          settings: ov?.settings,
          packages: Array.isArray(ov?.packages) ? ov.packages : [],
          clients: Array.isArray(ov?.clients) ? ov.clients : [],
        };
        const safeOrders = Array.isArray(ordRes?.orders) ? ordRes.orders : [];
        const safePendingCount = Number(ordRes?.pending_count || 0);

        setOverview(safeOverview);
        setSettingsForm((prev) => prev ?? safeOverview.settings);
        setPendingCount(safePendingCount);
        if (resetOffset) {
          setOrders(safeOrders);
          setOrdersOffset(safeOrders.length);
        } else {
          setOrders((prev) => [...prev, ...safeOrders]);
          setOrdersOffset((prev) => prev + safeOrders.length);
        }
        setHasMoreOrders(safeOrders.length === 20);

        if (resetOffset) {
          if (filter === 'ALL') {
            const approvedList = safeOrders.filter((o) => o.status === 'APPROVED');
            const closedList = safeOrders.filter(
              (o) => o.status === 'REJECTED' || o.status === 'EXPIRED'
            );
            setOrderSummary({
              total: safeOrders.length,
              approved: approvedList.length,
              closed: closedList.length,
              revenueIdr: approvedList.reduce((acc, o) => acc + (o.amount_idr || 0), 0),
            });
          } else if (filter === 'APPROVED') {
            setOrderSummary((prev) => ({
              ...prev,
              approved: safeOrders.length,
              revenueIdr: safeOrders.reduce((acc, o) => acc + (o.amount_idr || 0), 0),
            }));
          }
          setDashboardRefreshTick((t) => t + 1);
          if (safePendingCount > 0 && filter !== 'ALL' && filter !== 'PENDING') {
            const pendRes = await adminGetOrders(session.token, 'PENDING', 10, 0);
            processIncomingPendingOrders(
              Array.isArray(pendRes?.orders) ? pendRes.orders : [],
              Number(pendRes?.pending_count || 0),
              'PENDING'
            );
          } else {
            processIncomingPendingOrders(safeOrders, safePendingCount, filter);
          }
        }
      } catch (err) {
        handleAuthError(err);
      } finally {
        setLoading(false);
      }
    },
    [session.token, statusFilter, ordersOffset, handleAuthError, processIncomingPendingOrders]
  );

  useEffect(() => {
    if (activeTab === 'dashboard') {
      return;
    }
    if (activeTab === 'orders' || !overview) {
      loadData(statusFilter, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, statusFilter]);

  useEffect(() => {
    let active = true;
    void (async () => {
      await initAndroidNotificationChannel();
      const currentPerm = await getNotificationPermissionStateAsync();
      if (!active) return;
      setNotifPerm(currentPerm);
      if (isCapacitorNative() && currentPerm === 'default') {
        const requested = await requestOrderNotificationPermission();
        if (active) setNotifPerm(requested);
      }
      const dailyPing = await ensureDailyKeepalivePing(false);
      if (active && dailyPing) setKeepaliveStatus(dailyPing);
    })();

    const unsubTap = subscribeAndroidNotificationTap(() => {
      setActiveTab('orders');
      onTabChange?.('orders');
      setStatusFilter('PENDING');
    });

    return () => {
      active = false;
      unsubTap();
    };
  }, [onTabChange]);

  useEffect(() => {
    let pollingInFlight = false;

    const pollPendingOnly = async (fromRealtimeOrResume = false) => {
      if (pollingInFlight) return;
      if (!fromRealtimeOrResume && document.visibilityState !== 'visible') return;
      if (typeof navigator !== 'undefined' && !navigator.onLine) return;

      pollingInFlight = true;
      try {
        if (activeTab === 'orders' && ordersOffset <= 20) {
          const res = await adminGetOrders(session.token, statusFilter, 20, 0);
          const safeList = Array.isArray(res?.orders) ? res.orders : [];
          const safePend = Number(res?.pending_count || 0);
          setPendingCount(safePend);
          setOrders(safeList);
          setHasMoreOrders(safeList.length === 20);
          if (safePend > 0 && statusFilter !== 'ALL' && statusFilter !== 'PENDING') {
            const prevKnownCount = knownPendingIdsRef.current?.size ?? 0;
            if (knownPendingIdsRef.current === null || safePend > prevKnownCount) {
              const pendRes = await adminGetOrders(session.token, 'PENDING', 5, 0);
              processIncomingPendingOrders(
                Array.isArray(pendRes?.orders) ? pendRes.orders : [],
                Number(pendRes?.pending_count || 0),
                'PENDING'
              );
            }
          } else {
            processIncomingPendingOrders(safeList, safePend, statusFilter);
          }
        } else {
          // Hemat egress: tarik maks 5 order PENDING saja untuk notifikasi masuk
          const pendRes = await adminGetOrders(session.token, 'PENDING', 5, 0);
          const safeList = Array.isArray(pendRes?.orders) ? pendRes.orders : [];
          const safePend = Number(pendRes?.pending_count || 0);
          setPendingCount(safePend);
          processIncomingPendingOrders(safeList, safePend, 'PENDING');
        }
        if (fromRealtimeOrResume) {
          setDashboardRefreshTick((t) => t + 1);
        }
      } catch (err) {
        handleAuthError(err);
      } finally {
        pollingInFlight = false;
      }
    };

    const startPolling = () => {
      if (pollTimerRef.current !== null) window.clearInterval(pollTimerRef.current);
      pollTimerRef.current = window.setInterval(() => {
        void pollPendingOnly(false);
      }, 15000);
    };

    const stopPolling = () => {
      if (pollTimerRef.current !== null) {
        window.clearInterval(pollTimerRef.current);
        pollTimerRef.current = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        startPolling();
        void pollPendingOnly(true);
        void ensureDailyKeepalivePing(false).then((res) => {
          if (res) setKeepaliveStatus(res);
        });
      } else {
        stopPolling();
      }
    };

    const onWindowFocus = () => {
      void pollPendingOnly(true);
    };

    // Real-time stream: Supabase Realtime (order_push_signals + broadcast) & SSE /api/events/admin-orders
    const unsubRealtime = subscribeAdminNewOrders(() => {
      void pollPendingOnly(true);
    });

    // Native Android Capacitor app foreground resume
    let capAppHandle: { remove: () => Promise<void> } | null = null;
    let capDisposed = false;
    if (isCapacitorNative()) {
      void CapacitorApp.addListener('appStateChange', ({ isActive }) => {
        if (isActive) {
          startPolling();
          void pollPendingOnly(true);
          void ensureDailyKeepalivePing(false).then((res) => {
            if (res) setKeepaliveStatus(res);
          });
        }
      })
        .then((listener) => {
          if (capDisposed) {
            void listener.remove().catch(() => {});
          } else {
            capAppHandle = listener;
          }
        })
        .catch(() => {});
    }

    startPolling();
    void pollPendingOnly(true);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', onWindowFocus);

    return () => {
      capDisposed = true;
      stopPolling();
      unsubRealtime();
      if (capAppHandle) {
        void capAppHandle.remove().catch(() => {});
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('focus', onWindowFocus);
    };
  }, [session.token, statusFilter, activeTab, ordersOffset, handleAuthError, processIncomingPendingOrders]);

  const handleEnableApkNotifications = async () => {
    const nextPerm = await requestOrderNotificationPermission();
    setNotifPerm(nextPerm);
    if (soundEnabled) playOrderAlertSound();
    vibrateOrderAlert();

    if (nextPerm === 'granted') {
      setFeedback({
        type: 'success',
        text: 'Notifikasi APK/Browser aktif. Setiap order coin masuk akan memunculkan notifikasi dan pop-up otomatis.',
      });
    } else if (nextPerm === 'denied') {
      setFeedback({
        type: 'error',
        text: 'Izin notifikasi sistem ditolak browser/perangkat, namun pop-up aplikasi tetap muncul otomatis saat ada order masuk.',
      });
    } else {
      setFeedback({
        type: 'success',
        text: 'Pop-up notifikasi dalam aplikasi dan suara peringatan sudah aktif.',
      });
    }

    if (pendingCount > 0) {
      const pendingFromList = orders.find((o) => o.status === 'PENDING');
      if (pendingFromList) {
        setPopupOrder(pendingFromList);
        dispatchApkAndBrowserOrderNotification(pendingFromList, pendingCount);
      } else {
        try {
          const pendRes = await adminGetOrders(session.token, 'PENDING', 1, 0);
          const firstPending = Array.isArray(pendRes?.orders) ? pendRes.orders[0] : undefined;
          if (firstPending) {
            setPopupOrder(firstPending);
            dispatchApkAndBrowserOrderNotification(
              firstPending,
              Number(pendRes?.pending_count || 1)
            );
          }
        } catch {
          // Abaikan
        }
      }
    }
  };

  const handleApproveOrder = async (orderId: string) => {
    if (processingOrderId) return;
    setProcessingOrderId(orderId);
    setFeedback(null);
    try {
      const res = await adminApproveOrder(session.token, orderId);
      const settleNote =
        res.settled_cadangan > 0
          ? ` (Otomatis melunasi ${res.settled_cadangan} Coin Cadangan terpakai)`
          : '';
      setFeedback({
        type: 'success',
        text: `Order ${res.order_code} untuk ${formatWhatsAppDisplay(res.no_wa)} disetujui.${settleNote}`,
      });
      setPopupOrder((prev) => (prev?.id === orderId ? null : prev));
      await loadData(statusFilter, true);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setProcessingOrderId(null);
    }
  };

  const handleRejectOrder = async (orderId: string) => {
    if (processingOrderId) return;
    setProcessingOrderId(orderId);
    setFeedback(null);
    try {
      await adminRejectOrder(session.token, orderId, 'Ditolak oleh Admin Server');
      setFeedback({ type: 'success', text: 'Order berhasil ditolak.' });
      setPopupOrder((prev) => (prev?.id === orderId ? null : prev));
      await loadData(statusFilter, true);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setProcessingOrderId(null);
    }
  };

  const handleExpireStaleOrders = async () => {
    if (expiringOrders) return;
    setExpiringOrders(true);
    setFeedback(null);
    try {
      const res = await adminExpireStaleOrders(session.token);
      setFeedback({
        type: 'success',
        text:
          res.expired_count > 0
            ? `${res.expired_count} order pending melebihi 24 jam berhasil ditandai EXPIRED.`
            : 'Tidak ada order pending yang kedaluwarsa (>24 jam).',
      });
      await loadData(statusFilter, true);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setExpiringOrders(false);
    }
  };

  const handleQrUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !settingsForm) return;
    setFeedback(null);
    try {
      const { dataUrl, sizeKb } = await compressQrImageToDataUrl(file);
      setSettingsForm({ ...settingsForm, qr_code_url: dataUrl });
      setQrSizeNote(`QR global dikompresi otomatis ke ${sizeKb} KB (maks 300 KB).`);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses gambar QR Code.',
      });
    }
  };

  const handlePackageQrUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingPkg) return;
    setFeedback(null);
    try {
      const { dataUrl, sizeKb } = await compressQrImageToDataUrl(file);
      setEditingPkg({ ...editingPkg, qr_code_url: dataUrl });
      setPkgQrNote(`QR khusus paket dikompresi otomatis ke ${sizeKb} KB (maks 300 KB).`);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses gambar QR Code paket.',
      });
    }
  };

  const handlePackagePosterUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingPkg) return;
    setFeedback(null);
    try {
      const { dataUrl, sizeKb, width, height } = await compressPromoPosterToDataUrl(file);
      setEditingPkg({ ...editingPkg, promo_active: true, promo_poster_url: dataUrl });
      setPkgPosterMeta({ width, height, sizeKb });
      setPkgPosterNote(
        `Poster promosi siap (${width} × ${height} px · ${sizeKb} KB, tampil berjalan di header Client).`
      );
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses gambar poster promosi.',
      });
    }
  };

  const syncPromoIntervalFromMinutes = (minutes?: number) => {
    const m = Math.max(Math.trunc(Number(minutes) || 0), 0);
    if (m <= 0) {
      setPromoIntervalInput('');
      setPromoIntervalUnit('MINUTES');
    } else if (m >= 60 && m % 60 === 0) {
      setPromoIntervalInput(String(m / 60));
      setPromoIntervalUnit('HOURS');
    } else {
      setPromoIntervalInput(String(m));
      setPromoIntervalUnit('MINUTES');
    }
  };

  const handleQuickTogglePromo = async (pkg: CoinPackage) => {
    if (savingPkg) return;
    const nextPromoActive = !pkg.promo_active;
    if (nextPromoActive && !pkg.promo_poster_url) {
      setPkgQrNote('');
      setPkgPosterMeta(null);
      setServiceFeeInput(pkg.service_fee_percent ? String(pkg.service_fee_percent) : '');
      setTaxInput(pkg.tax_percent ? String(pkg.tax_percent) : '');
      setDiscountInput(pkg.discount_percent ? String(pkg.discount_percent) : '');
      syncPromoIntervalFromMinutes(pkg.promo_interval_minutes);
      setPkgPosterNote('Unggah gambar poster promosi terlebih dahulu agar Post Promosi bisa berjalan di header Client.');
      setEditingPkg({
        ...pkg,
        service_fee_percent: pkg.service_fee_percent ?? 0,
        tax_percent: pkg.tax_percent ?? 0,
        discount_percent: pkg.discount_percent ?? 0,
        promo_active: true,
        promo_poster_url: pkg.promo_poster_url || '',
        promo_interval_minutes: pkg.promo_interval_minutes ?? 0,
        qr_code_url: pkg.qr_code_url || '',
      });
      return;
    }
    setSavingPkg(true);
    setFeedback(null);
    try {
      await adminManagePackage(session.token, {
        ...pkg,
        promo_active: nextPromoActive,
      });
      setFeedback({
        type: 'success',
        text: nextPromoActive
          ? `Post promosi "${pkg.name}" diaktifkan dan tampil di header Client.`
          : `Post promosi "${pkg.name}" dinonaktifkan dari header Client.`,
      });
      await loadData(statusFilter, true);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setSavingPkg(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm || savingSettings) return;
    setSavingSettings(true);
    setFeedback(null);
    try {
      await adminUpdateSettings(session.token, settingsForm);
      setFeedback({
        type: 'success',
        text: 'Pengaturan pembayaran & server disimpan dan otomatis tersinkron ke cloud Client.',
      });
      await loadData(statusFilter, true);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSaveCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingCreds) return;
    setSavingCreds(true);
    setFeedback(null);
    try {
      const res = await adminChangeCredentials(session.token, oldPassword, newUsername, newPassword);
      setOldPassword('');
      setNewPassword('');
      setFeedback({
        type: 'success',
        text: `Kredensial admin diperbarui (username: ${res.username}).`,
      });
    } catch (err) {
      handleAuthError(err);
    } finally {
      setSavingCreds(false);
    }
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg || savingPkg) return;
    setSavingPkg(true);
    setFeedback(null);
    try {
      await adminManagePackage(session.token, editingPkg);
      setEditingPkg(null);
      setServiceFeeInput('');
      setTaxInput('');
      setDiscountInput('');
      setPromoIntervalInput('');
      setPromoIntervalUnit('MINUTES');
      setPkgQrNote('');
      setPkgPosterNote('');
      setPkgPosterMeta(null);
      setFeedback({
        type: 'success',
        text: 'Paket coin, tarif %, QR Code, & status post promosi disimpan dan otomatis disinkronkan ke Client.',
      });
      await loadData(statusFilter, true);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setSavingPkg(false);
    }
  };

  const openNewPackage = () => {
    setPkgQrNote('');
    setPkgPosterNote('');
    setPkgPosterMeta(null);
    setServiceFeeInput('');
    setTaxInput('');
    setDiscountInput('');
    setPromoIntervalInput('');
    setPromoIntervalUnit('MINUTES');
    setEditingPkg({
      id: `pkg-${Date.now()}`,
      name: '',
      package_type: 'COIN',
      coin_amount: 500,
      duration_months: 0,
      price_idr: 40000,
      service_fee_percent: 0,
      tax_percent: 0,
      discount_percent: 0,
      promo_active: false,
      promo_poster_url: '',
      promo_interval_minutes: 0,
      description: '',
      qr_code_url: '',
      is_active: true,
      sort_order: (overview?.packages?.length || 6) + 1,
    });
  };

  return (
    <div className="space-y-5">
      {(activeTab === 'connections' || activeTab === 'packages' || activeTab === 'settings') && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => loadData(statusFilter, true)}
            disabled={loading}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Segarkan
          </button>
        </div>
      )}

      {pendingCount > 0 && activeTab !== 'orders' && (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
              <BellRing className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-red-950">
                Ada {pendingCount} Order Pembelian Coin Menunggu Persetujuan
              </h2>
              <p className="text-xs text-red-800">
                Periksa bukti transfer WhatsApp client lalu klik Setujui agar coin atau paket unlimited aktif otomatis.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              switchTab('orders');
              setStatusFilter('PENDING');
            }}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 whitespace-nowrap shrink-0"
          >
            Tinjau Order Pending
          </button>
        </div>
      )}

      {feedback && (
        <div
          role="alert"
          className={`rounded-xl border p-3.5 text-xs font-medium ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* TAB 0: DASHBOARD EKSEKUTIF */}
      {activeTab === 'dashboard' && (
        <AdminDashboardView
          token={session.token}
          refreshTrigger={dashboardRefreshTick}
          processingOrderId={processingOrderId}
          onApproveOrder={handleApproveOrder}
          onRejectOrder={handleRejectOrder}
          onPendingCountSync={(cnt) => setPendingCount(cnt)}
          onOpenTab={(tab, filterPending) => {
            switchTab(tab);
            if (filterPending) setStatusFilter('PENDING');
          }}
          onAuthError={handleAuthError}
        />
      )}

      {/* TAB 1: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {/* Compact 2 Baris 1 Kolom Kecil KPI Order */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            <button
              type="button"
              onClick={() => setStatusFilter('ALL')}
              className={`flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${
                statusFilter === 'ALL'
                  ? 'border-blue-600 ring-2 ring-blue-600/15 bg-blue-50/30'
                  : 'border-slate-200/90 hover:border-slate-300'
              }`}
            >
              <p className="truncate text-[11px] font-semibold text-slate-500">Order Terbaru</p>
              <div className="flex items-baseline justify-between gap-1.5">
                <p className="font-mono text-lg font-extrabold leading-none tabular-nums text-slate-900">
                  {orderSummary.total || orders.length}
                </p>
                <span className="truncate text-[10px] font-medium text-slate-400">semua status</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter('PENDING')}
              className={`flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${
                statusFilter === 'PENDING'
                  ? 'border-red-600 ring-2 ring-red-600/15 bg-red-50/30'
                  : 'border-slate-200/90 hover:border-slate-300'
              }`}
            >
              <p className="truncate text-[11px] font-semibold text-slate-500">Order Pending</p>
              <div className="flex items-baseline justify-between gap-1.5">
                <p className="font-mono text-lg font-extrabold leading-none tabular-nums text-red-600">
                  {pendingCount}
                </p>
                <span className="truncate text-[10px] font-medium text-slate-400">
                  {pendingCount > 0 ? 'perlu approve' : 'antrean kosong'}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter('APPROVED')}
              className={`flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${
                statusFilter === 'APPROVED'
                  ? 'border-emerald-600 ring-2 ring-emerald-600/15 bg-emerald-50/30'
                  : 'border-slate-200/90 hover:border-slate-300'
              }`}
            >
              <p className="truncate text-[11px] font-semibold text-slate-500">Disetujui</p>
              <div className="flex items-baseline justify-between gap-1.5">
                <p className="font-mono text-lg font-extrabold leading-none tabular-nums text-emerald-700">
                  {orderSummary.approved}
                </p>
                <span className="truncate text-[10px] font-medium text-slate-400">approved</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter('REJECTED')}
              className={`flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${
                statusFilter === 'REJECTED' || statusFilter === 'EXPIRED'
                  ? 'border-amber-600 ring-2 ring-amber-600/15 bg-amber-50/30'
                  : 'border-slate-200/90 hover:border-slate-300'
              }`}
            >
              <p className="truncate text-[11px] font-semibold text-slate-500">Ditolak / Expired</p>
              <div className="flex items-baseline justify-between gap-1.5">
                <p className="font-mono text-lg font-extrabold leading-none tabular-nums text-amber-700">
                  {orderSummary.closed}
                </p>
                <span className="truncate text-[10px] font-medium text-slate-400">dibatalkan</span>
              </div>
            </button>

            <div className="col-span-2 flex w-full flex-col justify-between gap-1 rounded-xl border border-slate-200/90 bg-white px-3 py-2 sm:col-span-1">
              <p className="truncate text-[11px] font-semibold text-slate-500">Omzet Disetujui</p>
              <div className="flex items-baseline justify-between gap-1.5">
                <p className="truncate font-mono text-base font-extrabold leading-none tabular-nums text-blue-700">
                  {formatIDR(orderSummary.revenueIdr)}
                </p>
                <span className="truncate text-[10px] font-medium text-slate-400">terverifikasi</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-base font-bold text-slate-900">Daftar Order Pembelian Coin</h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => loadData(statusFilter, true)}
                  disabled={loading}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                  Segarkan
                </button>
                <button
                  type="button"
                  onClick={handleExpireStaleOrders}
                  disabled={expiringOrders}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <Clock className="h-3.5 w-3.5 text-amber-600" />
                  {expiringOrders ? 'Memeriksa...' : 'Bersihkan Order >24 Jam'}
                </button>
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
                  {(['ALL', 'PENDING', 'APPROVED', 'REJECTED', 'EXPIRED'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        statusFilter === st
                          ? 'bg-blue-700 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {st === 'ALL' ? 'Semua' : st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
                Belum ada order untuk filter ini.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {orders.map((ord) => {
                  const isPending = ord.status === 'PENDING';
                  const isBusy = processingOrderId === ord.id;
                  return (
                    <div
                      key={ord.id}
                      className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-slate-900">
                          {ord.order_code}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="text-sm font-semibold text-blue-700">
                          {ord.package_name}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-slate-700">
                          {ord.amount_idr > 0 ? formatIDR(ord.amount_idr) : 'Nego WA'}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono text-slate-700">
                          HP/WA: {formatWhatsAppDisplay(ord.no_wa)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Dibuat: {formatJakartaDateTime(ord.created_at)}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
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
                          {ord.status === 'PENDING' && <Clock className="h-3.5 w-3.5" />}
                          {ord.status === 'REJECTED' && <XCircle className="h-3.5 w-3.5" />}
                          {ord.status === 'EXPIRED' && <AlertTriangle className="h-3.5 w-3.5" />}
                          {ord.status}
                        </span>
                      </div>
                    </div>

                    {isPending && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleApproveOrder(ord.id)}
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {isBusy ? 'Memproses...' : 'Setujui (Approve)'}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleRejectOrder(ord.id)}
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Tolak
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

            {hasMoreOrders && (
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => loadData(statusFilter, false)}
                  disabled={loading}
                  className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {loading ? 'Memuat...' : 'Muat 20 Order Berikutnya'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: KONEKSI CLIENT (SERVER <-> CLIENT CONNECTOR) */}
      {activeTab === 'connections' && overview && (
        <AdminConnectionsView
          token={session.token}
          settings={overview.settings}
          clients={Array.isArray(overview.clients) ? overview.clients : []}
          onRefresh={() => loadData(statusFilter, true)}
          onAuthError={handleAuthError}
        />
      )}

      {/* TAB 3: PELANGGAN PROFESIONAL */}
      {activeTab === 'customers' && (
        <AdminCustomersView token={session.token} onAuthError={handleAuthError} />
      )}

      {/* TAB 3: PACKAGES + PER-PACKAGE QR CODE */}
      {activeTab === 'packages' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Kelola Paket & QR Code Pembayaran Per Paket
              </h2>
              <p className="text-xs text-slate-500">
                Unggah QR Code nominal berbeda untuk setiap paket. Saat client memilih paket, QR Code khusus paket tersebut akan muncul otomatis.
              </p>
            </div>
            <button
              type="button"
              onClick={openNewPackage}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" />
              Tambah Paket
            </button>
          </div>

          {editingPkg && (
            <form
              onSubmit={handleSavePackage}
              className="space-y-4 rounded-2xl border border-blue-200 bg-blue-50/40 p-5"
            >
              <h3 className="text-sm font-bold text-slate-900">
                Form Paket Coin & QR Pembayaran ({editingPkg.name || 'Paket Baru'})
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Paket</label>
                  <input
                    type="text"
                    required
                    value={editingPkg.name}
                    onChange={(e) => setEditingPkg({ ...editingPkg, name: e.target.value })}
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Tipe Paket</label>
                  <select
                    value={editingPkg.package_type}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, package_type: e.target.value as PackageType })
                    }
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                  >
                    <option value="COIN">COIN (Reguler)</option>
                    <option value="UNLIMITED">UNLIMITED (Bulanan)</option>
                    <option value="NEGO">NEGO (WhatsApp Admin)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Harga (Rp)</label>
                  <input
                    type="number"
                    min={0}
                    value={editingPkg.price_idr}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, price_idr: Number(e.target.value) })
                    }
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Jumlah Coin</label>
                  <input
                    type="number"
                    min={0}
                    value={editingPkg.coin_amount}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, coin_amount: Number(e.target.value) })
                    }
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Durasi (Bulan)</label>
                  <input
                    type="number"
                    min={0}
                    value={editingPkg.duration_months}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, duration_months: Number(e.target.value) })
                    }
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Layanan (% Harga)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step="0.1"
                    placeholder="Kosong = 0%"
                    disabled={editingPkg.package_type === 'NEGO'}
                    value={serviceFeeInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setServiceFeeInput(raw);
                      const parsed =
                        raw.trim() === '' ? 0 : Math.min(Math.max(Number(raw) || 0, 0), 100);
                      setEditingPkg({
                        ...editingPkg,
                        service_fee_percent: parsed,
                      });
                    }}
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-mono placeholder:text-slate-400 disabled:bg-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Pajak (% Harga)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step="0.1"
                    placeholder="Kosong = 0%"
                    disabled={editingPkg.package_type === 'NEGO'}
                    value={taxInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setTaxInput(raw);
                      const parsed =
                        raw.trim() === '' ? 0 : Math.min(Math.max(Number(raw) || 0, 0), 100);
                      setEditingPkg({
                        ...editingPkg,
                        tax_percent: parsed,
                      });
                    }}
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-mono placeholder:text-slate-400 disabled:bg-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Diskon (% Harga)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step="0.1"
                    placeholder="Kosong = 0%"
                    disabled={editingPkg.package_type === 'NEGO'}
                    value={discountInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setDiscountInput(raw);
                      const parsed =
                        raw.trim() === '' ? 0 : Math.min(Math.max(Number(raw) || 0, 0), 100);
                      setEditingPkg({
                        ...editingPkg,
                        discount_percent: parsed,
                      });
                    }}
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-mono placeholder:text-slate-400 disabled:bg-slate-100"
                  />
                </div>
                <div className="flex items-end pb-2 sm:col-span-2 lg:col-span-3">
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800">
                    <input
                      type="checkbox"
                      checked={editingPkg.is_active}
                      onChange={(e) => setEditingPkg({ ...editingPkg, is_active: e.target.checked })}
                      className="h-4 w-4 rounded border-slate-300 text-blue-700"
                    />
                    Aktifkan Paket di Pusat Coin
                  </label>
                </div>
              </div>

              {editingPkg.package_type !== 'NEGO' && (() => {
                const pricing = computePackagePricing(editingPkg);
                return (
                  <div className="rounded-xl border border-blue-200 bg-white p-3.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-slate-700">Ringkasan Kalkulasi Harga Paket</span>
                      <span className="font-mono text-base font-extrabold text-blue-700">
                        Total Akhir: {formatIDR(pricing.finalPrice)}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-[11px] text-slate-600 sm:grid-cols-4">
                      <div>Harga Dasar: <strong className="font-mono text-slate-900">{formatIDR(pricing.basePrice)}</strong></div>
                      <div>Diskon ({pricing.discountPercent}%): <strong className="font-mono text-emerald-700">-{formatIDR(pricing.discountAmount)}</strong></div>
                      <div>Layanan ({pricing.serviceFeePercent}%): <strong className="font-mono text-slate-900">+{formatIDR(pricing.serviceFeeAmount)}</strong></div>
                      <div>Pajak ({pricing.taxPercent}%): <strong className="font-mono text-slate-900">+{formatIDR(pricing.taxAmount)}</strong></div>
                    </div>
                  </div>
                );
              })()}

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Deskripsi</label>
                <input
                  type="text"
                  value={editingPkg.description}
                  onChange={(e) => setEditingPkg({ ...editingPkg, description: e.target.value })}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                />
              </div>

              {/* Tombol Post Promosi Aktif / Tidak + Upload Poster Promosi */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Post Promosi Header Client (Poster Berjalan Kanan ke Kiri)
                    </p>
                    <p className="text-xs text-slate-500">
                      Jika diaktifkan, poster promosi akan tampil berjalan dari kanan ke kiri di header notifikasi Client dan mengarah ke pembelian paket ini saat diklik.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingPkg({ ...editingPkg, promo_active: !editingPkg.promo_active })
                    }
                    className={`inline-flex min-h-[40px] items-center justify-center rounded-xl px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      editingPkg.promo_active
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {editingPkg.promo_active ? 'Post Promosi: AKTIF' : 'Post Promosi: TIDAK AKTIF'}
                  </button>
                </div>

                {editingPkg.promo_active && (
                  <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-bold text-emerald-950">Upload Poster Promosi</p>
                        <p className="text-[11px] text-emerald-800">
                          Ukuran disarankan: <strong>1200 × 300 px</strong> (rasio banner horizontal 4:1), format PNG/JPG/WebP, dikompresi otomatis maks sisi 1080 px &amp; 380 KB.
                        </p>
                      </div>
                      <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap shrink-0">
                        <Upload className="h-3.5 w-3.5" />
                        Unggah Poster Promosi
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePackagePosterUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {pkgPosterNote && (
                      <p className="text-xs font-medium text-emerald-800">{pkgPosterNote}</p>
                    )}

                    {editingPkg.promo_poster_url ? (
                      <div className="flex flex-wrap items-center gap-4">
                        <img
                          src={editingPkg.promo_poster_url}
                          alt={`Poster Promosi ${editingPkg.name}`}
                          referrerPolicy="no-referrer"
                          onLoad={(e) => {
                            const w = e.currentTarget.naturalWidth;
                            const h = e.currentTarget.naturalHeight;
                            const url = editingPkg.promo_poster_url || '';
                            const approxKb = url.startsWith('data:')
                              ? Math.round((url.length * 3) / 4 / 1024)
                              : 0;
                            if (w > 0 && h > 0) {
                              setPkgPosterMeta((prev) =>
                                prev && prev.width === w && prev.height === h
                                  ? prev
                                  : { width: w, height: h, sizeKb: approxKb || prev?.sizeKb || 0 }
                              );
                            }
                          }}
                          className="h-16 w-auto max-w-[260px] rounded-lg border border-emerald-200 bg-white object-cover shadow-xs"
                        />
                        <div className="space-y-1">
                          {pkgPosterMeta && (
                            <p className="text-[11px] font-semibold text-emerald-900">
                              Ukuran terpasang: <span className="font-mono">{pkgPosterMeta.width} × {pkgPosterMeta.height} px</span>
                              {pkgPosterMeta.sizeKb > 0 ? (
                                <span className="font-mono"> · {pkgPosterMeta.sizeKb} KB</span>
                              ) : null}
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPkg({ ...editingPkg, promo_poster_url: '' });
                              setPkgPosterNote('');
                              setPkgPosterMeta(null);
                            }}
                            className="text-xs font-semibold text-red-700 hover:underline"
                          >
                            Hapus Poster Promosi
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[11px] font-medium text-amber-800">
                        Belum ada poster diunggah — unggah gambar poster agar tampil di header Client.
                      </p>
                    )}

                    {/* Pengaturan Interval Kemunculan Promosi (Menit / Jam) */}
                    <div className="border-t border-emerald-200 pt-3">
                      <label className="mb-1 block text-xs font-bold text-emerald-950">
                        Jadwal Kemunculan Promosi (Setiap Menit / Jam)
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          max={10080}
                          placeholder="Kosong = Selalu tampil"
                          value={promoIntervalInput}
                          onChange={(e) => {
                            const raw = e.target.value;
                            setPromoIntervalInput(raw);
                            const num = raw.trim() === '' ? 0 : Math.max(Math.trunc(Number(raw) || 0), 0);
                            const mins = promoIntervalUnit === 'HOURS' ? num * 60 : num;
                            setEditingPkg({ ...editingPkg, promo_interval_minutes: mins });
                          }}
                          className="min-h-[38px] w-44 rounded-lg border border-emerald-300 bg-white px-3 text-xs font-mono text-slate-900 placeholder:text-slate-400"
                        />
                        <select
                          value={promoIntervalUnit}
                          onChange={(e) => {
                            const nextUnit = e.target.value as 'MINUTES' | 'HOURS';
                            setPromoIntervalUnit(nextUnit);
                            const num =
                              promoIntervalInput.trim() === ''
                                ? 0
                                : Math.max(Math.trunc(Number(promoIntervalInput) || 0), 0);
                            const mins = nextUnit === 'HOURS' ? num * 60 : num;
                            setEditingPkg({ ...editingPkg, promo_interval_minutes: mins });
                          }}
                          className="min-h-[38px] rounded-lg border border-emerald-300 bg-white px-3 text-xs font-semibold text-slate-800"
                        >
                          <option value="MINUTES">Menit Sekali</option>
                          <option value="HOURS">Jam Sekali</option>
                        </select>
                      </div>
                      <p className="mt-1 text-[11px] text-emerald-800">
                        {(editingPkg.promo_interval_minutes || 0) > 0
                          ? `Promosi akan otomatis muncul di header Client setiap ${
                              promoIntervalUnit === 'HOURS'
                                ? `${Math.max(Math.trunc(Number(promoIntervalInput) || 0), 0)} jam sekali (${editingPkg.promo_interval_minutes} menit)`
                                : `${editingPkg.promo_interval_minutes} menit sekali`
                            } (tampil 30 detik setiap siklus).`
                          : 'Kosongkan atau isi 0 agar poster promosi selalu tampil terus-menerus di header Client.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Upload QR Code Khusus Paket Ini */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      QR Code Pembayaran Khusus Paket Ini (Total Akhir {formatIDR(computePackagePricing(editingPkg).finalPrice)})
                    </p>
                    <p className="text-xs text-slate-500">
                      Otomatis dikompresi maks 300 KB. Jika kosong, sistem memakai QR Code global dari Pengaturan Server.
                    </p>
                  </div>
                  <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0">
                    <Upload className="h-3.5 w-3.5" />
                    Unggah QR Paket
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePackageQrUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {pkgQrNote && <p className="text-xs font-medium text-emerald-700">{pkgQrNote}</p>}

                {editingPkg.qr_code_url && (
                  <div className="flex items-center gap-4">
                    <img
                      src={editingPkg.qr_code_url}
                      alt={`QR ${editingPkg.name}`}
                      referrerPolicy="no-referrer"
                      className="h-24 w-24 rounded-lg border border-slate-200 bg-white object-contain p-1"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPkg({ ...editingPkg, qr_code_url: '' });
                        setPkgQrNote('');
                      }}
                      className="text-xs font-semibold text-red-700 hover:underline"
                    >
                      Hapus QR Paket Ini
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={savingPkg}
                  className="min-h-[42px] rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  {savingPkg ? 'Menyimpan...' : 'Simpan Paket & QR'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingPkg(null);
                    setServiceFeeInput('');
                    setTaxInput('');
                    setDiscountInput('');
                    setPromoIntervalInput('');
                    setPromoIntervalUnit('MINUTES');
                    setPkgQrNote('');
                    setPkgPosterNote('');
                    setPkgPosterMeta(null);
                  }}
                  className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700"
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {(overview?.packages || []).map((pkg) => {
              const pricing = computePackagePricing(pkg);
              return (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{pkg.name}</h3>
                      <span
                        className={`text-xs font-semibold ${
                          pkg.is_active ? 'text-emerald-700' : 'text-slate-400'
                        }`}
                      >
                        {pkg.is_active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </div>
                    <div className="mt-2">
                      {pkg.package_type === 'NEGO' ? (
                        <p className="font-mono text-lg font-bold text-blue-700">Nego via WA Admin</p>
                      ) : (
                        <>
                          {pricing.hasAdjustments && (
                            <p className="font-mono text-xs text-slate-400 line-through">
                              {formatIDR(pricing.basePrice)}
                            </p>
                          )}
                          <p className="font-mono text-lg font-bold text-blue-700">
                            {formatIDR(pricing.finalPrice)}
                          </p>
                          {pricing.hasAdjustments && (
                            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                              {pricing.discountPercent > 0 ? `Diskon ${pricing.discountPercent}%` : ''}
                              {pricing.discountPercent > 0 && (pricing.serviceFeePercent > 0 || pricing.taxPercent > 0) ? ' · ' : ''}
                              {pricing.serviceFeePercent > 0 ? `Layanan +${pricing.serviceFeePercent}%` : ''}
                              {pricing.serviceFeePercent > 0 && pricing.taxPercent > 0 ? ' · ' : ''}
                              {pricing.taxPercent > 0 ? `Pajak +${pricing.taxPercent}%` : ''}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{pkg.description}</p>

                    {pkg.promo_active && pkg.promo_poster_url && (
                      <div className="mt-3 overflow-hidden rounded-lg border border-emerald-200 bg-emerald-50/70 p-2">
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <p className="text-[10.5px] font-bold text-emerald-800">
                            Poster Promosi Aktif di Header Client
                          </p>
                          <span className="text-[10px] font-semibold text-emerald-700">
                            {(pkg.promo_interval_minutes || 0) > 0
                              ? (pkg.promo_interval_minutes || 0) >= 60 && (pkg.promo_interval_minutes || 0) % 60 === 0
                                ? `Tiap ${(pkg.promo_interval_minutes || 0) / 60} jam`
                                : `Tiap ${pkg.promo_interval_minutes} menit`
                              : 'Selalu tampil'}
                          </span>
                        </div>
                        <img
                          src={pkg.promo_poster_url}
                          alt={`Poster ${pkg.name}`}
                          referrerPolicy="no-referrer"
                          className="h-12 w-full rounded object-cover"
                        />
                      </div>
                    )}

                    <div className="mt-3 flex items-center gap-2 text-xs">
                      {pkg.qr_code_url ? (
                        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-emerald-800">
                          <img
                            src={pkg.qr_code_url}
                            alt={`QR ${pkg.name}`}
                            referrerPolicy="no-referrer"
                            className="h-7 w-7 rounded bg-white object-contain"
                          />
                          <span className="font-semibold">QR Khusus Paket Terpasang</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <QrCode className="h-3.5 w-3.5" />
                          <span>{pkg.package_type === 'NEGO' ? 'Nego WhatsApp' : 'Pakai QR Global / Rekening'}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      type="button"
                      disabled={savingPkg}
                      onClick={() => handleQuickTogglePromo(pkg)}
                      className={`min-h-[38px] w-full rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                        pkg.promo_active
                          ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {pkg.promo_active ? 'Post Promosi: Aktif (Klik Nonaktifkan)' : 'Post Promosi: Nonaktif (Klik Aktifkan)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPkgQrNote('');
                        setPkgPosterNote('');
                        setPkgPosterMeta(null);
                        setServiceFeeInput(pkg.service_fee_percent ? String(pkg.service_fee_percent) : '');
                        setTaxInput(pkg.tax_percent ? String(pkg.tax_percent) : '');
                        setDiscountInput(pkg.discount_percent ? String(pkg.discount_percent) : '');
                        syncPromoIntervalFromMinutes(pkg.promo_interval_minutes);
                        setEditingPkg({
                          ...pkg,
                          service_fee_percent: pkg.service_fee_percent ?? 0,
                          tax_percent: pkg.tax_percent ?? 0,
                          discount_percent: pkg.discount_percent ?? 0,
                          promo_active: Boolean(pkg.promo_active),
                          promo_poster_url: pkg.promo_poster_url || '',
                          promo_interval_minutes: pkg.promo_interval_minutes ?? 0,
                          qr_code_url: pkg.qr_code_url || '',
                        });
                      }}
                      className="min-h-[40px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Edit Paket, Tarif % &amp; Poster
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: SETTINGS & SECURITY */}
      {activeTab === 'settings' && settingsForm && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleSaveSettings}
            className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-base font-bold text-slate-900">
              Pembayaran, Kuota & Kill-Switch Keamanan
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Kode Server (Server ID Penghubung Client)
                </label>
                <input
                  type="text"
                  required
                  value={settingsForm.server_code}
                  onChange={(e) => setSettingsForm({ ...settingsForm, server_code: e.target.value })}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  No. WhatsApp Admin Server (08...)
                </label>
                <input
                  type="text"
                  required
                  value={settingsForm.admin_wa}
                  onChange={(e) => setSettingsForm({ ...settingsForm, admin_wa: e.target.value })}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Bank</label>
                <input
                  type="text"
                  required
                  value={settingsForm.bank_name}
                  onChange={(e) => setSettingsForm({ ...settingsForm, bank_name: e.target.value })}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Nomor Rekening
                </label>
                <input
                  type="text"
                  required
                  value={settingsForm.bank_account_no}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, bank_account_no: e.target.value })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Atas Nama Rekening
                </label>
                <input
                  type="text"
                  required
                  value={settingsForm.bank_account_name}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, bank_account_name: e.target.value })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Default Coin Free / Bulan
                </label>
                <input
                  type="number"
                  min={0}
                  value={settingsForm.default_free_coins}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      default_free_coins: Number(e.target.value),
                    })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Default Coin Cadangan / 3 Bulan
                </label>
                <input
                  type="number"
                  min={0}
                  value={settingsForm.default_cadangan_coins}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      default_cadangan_coins: Number(e.target.value),
                    })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
                />
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-slate-900">QR Code Cadangan Global (Maks 300 KB)</p>
                  <p className="text-xs text-slate-500">
                    Dipakai jika paket tidak memiliki QR Code khusus.
                  </p>
                </div>
                <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap">
                  <Upload className="h-3.5 w-3.5" />
                  Unggah QR
                  <input type="file" accept="image/*" onChange={handleQrUpload} className="hidden" />
                </label>
              </div>
              {qrSizeNote && <p className="text-xs font-medium text-emerald-700">{qrSizeNote}</p>}
              {settingsForm.qr_code_url && (
                <div className="flex items-center gap-4">
                  <img
                    src={settingsForm.qr_code_url}
                    alt="Preview QR Global"
                    referrerPolicy="no-referrer"
                    className="h-24 w-24 rounded-lg border border-slate-200 bg-white object-contain p-1"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSettingsForm({ ...settingsForm, qr_code_url: '' });
                      setQrSizeNote('');
                    }}
                    className="text-xs font-semibold text-red-700 hover:underline"
                  >
                    Hapus QR Global
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-3 rounded-xl border border-red-200 bg-red-50/50 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-red-900">
                <ShieldAlert className="h-4 w-4" />
                Saklar Keamanan & Perlindungan Kode (Kill-Switch)
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-xs text-slate-800">
                <input
                  type="checkbox"
                  checked={settingsForm.maintenance_mode}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, maintenance_mode: e.target.checked })
                  }
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-red-600"
                />
                <span>
                  <strong className="block text-slate-900">
                    Aktifkan Maintenance Mode (Global Kill-Switch — Transaksi Client Dibebaskan)
                  </strong>
                  Selama maintenance berlangsung, seluruh transaksi & ekspor client tetap berjalan tanpa hambatan dan bebas potongan coin (0 coin).
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 text-xs text-slate-800">
                <input
                  type="checkbox"
                  checked={settingsForm.block_unauthorized_client}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      block_unauthorized_client: e.target.checked,
                    })
                  }
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-red-600"
                />
                <span>
                  <strong className="block text-slate-900">Blokir Client Tidak Terotorisasi (Cek Signature)</strong>
                  Tolak akses jika aplikasi APK/Web dimodifikasi atau tidak mengirim signature yang cocok.
                </span>
              </label>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Signature Integritas Resmi Client
                </label>
                <input
                  type="text"
                  value={settingsForm.client_app_signature}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, client_app_signature: e.target.value })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-300 bg-white px-3 text-xs font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="min-h-[46px] w-full rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
            >
              {savingSettings ? 'Menyimpan...' : 'Simpan Pengaturan Server'}
            </button>
          </form>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-white">
                  <Bell className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Notifikasi Order Android &amp; Ping Harian Supabase
                  </h2>
                  <p className="text-xs text-slate-500">
                    Kontrol izin notifikasi tray Android realtime dan ping harian otomatis untuk mencegah Supabase tertidur.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleEnableApkNotifications}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    notifPerm === 'granted'
                      ? 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Bell className="h-4 w-4" />
                  {notifPerm === 'granted' ? 'Notif APK / Browser Aktif' : 'Aktifkan Notif APK / Browser'}
                </button>

                <button
                  type="button"
                  onClick={() => setSoundEnabled((prev) => !prev)}
                  aria-label={soundEnabled ? 'Matikan suara notifikasi' : 'Nyalakan suara notifikasi'}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    soundEnabled
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-emerald-700" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-slate-400" />
                  )}
                  <span>{soundEnabled ? 'Suara Peringatan: ON' : 'Suara Peringatan: OFF'}</span>
                </button>

                <button
                  type="button"
                  disabled={pingingKeepalive}
                  onClick={async () => {
                    setPingingKeepalive(true);
                    try {
                      const res = await ensureDailyKeepalivePing(true);
                      if (res) {
                        setKeepaliveStatus(res);
                        setFeedback({
                          type: res.ok ? 'success' : 'error',
                          text: res.detail,
                        });
                      }
                    } finally {
                      setPingingKeepalive(false);
                    }
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap"
                >
                  <RefreshCw className={`h-4 w-4 ${pingingKeepalive ? 'animate-spin' : ''}`} />
                  <span>{pingingKeepalive ? 'Mengirim Ping...' : 'Tes Ping Server Sekarang'}</span>
                </button>
              </div>

              <p className="text-xs text-slate-500">
                Mode koneksi: <span className="font-semibold text-slate-700">{isSupabaseReady() ? 'Cloud Supabase Realtime' : 'Server Backend Express'}</span>
                {keepaliveStatus?.checked_at && (
                  <>
                    {' '}· Ping terakhir:{' '}
                    <span className="font-mono text-slate-700">
                      {formatJakartaDateTime(keepaliveStatus.checked_at)}
                    </span>
                  </>
                )}
              </p>
            </div>

            <form
              onSubmit={handleSaveCredentials}
              className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <KeyRound className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">Ubah Username & Password Admin</h2>
                  <p className="text-xs text-slate-500">
                    Wajib memverifikasi password lama sebelum menyimpan hash baru.
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Password Lama</label>
                <input
                  type="password"
                  required
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Username Baru</label>
                <input
                  type="text"
                  required
                  minLength={3}
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Password Baru (minimal 6 karakter)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={savingCreds}
                className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
              >
                {savingCreds ? 'Memperbarui...' : 'Perbarui Kredensial Admin'}
              </button>
            </form>
          </div>
        </div>
      )}
      {/* POP-UP NOTIFIKASI ORDER MASUK (WEB & ANDROID APK) */}
      <AnimatePresence>
        {popupOrder && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-order-title"
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 backdrop-blur-xs sm:items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 bg-red-600 px-5 py-4 text-white">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <BellRing className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 id="popup-order-title" className="text-sm font-bold">
                      Order Coin Baru Masuk
                    </h2>
                    <p className="text-xs text-red-100">
                      {pendingCount > 1
                        ? `${pendingCount} order pending menunggu persetujuan`
                        : 'Segera verifikasi pembayaran client'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPopupOrder(null)}
                  aria-label="Tutup pop-up notifikasi"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-red-100 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4 p-5">
                <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Kode Order</span>
                    <span className="font-mono font-bold text-slate-900">
                      {popupOrder.order_code}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Paket Dipilih</span>
                    <span className="font-semibold text-blue-700">{popupOrder.package_name}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Nominal</span>
                    <span className="font-mono font-bold tabular-nums text-slate-900">
                      {popupOrder.amount_idr > 0 ? formatIDR(popupOrder.amount_idr) : 'Nego via WA'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">No. HP / WA Client</span>
                    <span className="font-mono font-semibold text-slate-900">
                      {formatWhatsAppDisplay(popupOrder.no_wa)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Waktu Masuk</span>
                    <span className="text-slate-700">
                      {formatJakartaDateTime(popupOrder.created_at)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    disabled={processingOrderId === popupOrder.id}
                    onClick={() => handleApproveOrder(popupOrder.id)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {processingOrderId === popupOrder.id ? 'Memproses...' : 'Setujui Sekarang'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPopupOrder(null);
                      switchTab('orders');
                      setStatusFilter('PENDING');
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Tinjau Order
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
