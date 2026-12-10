import {
  BellRing,
  BookOpen,
  LayoutDashboard,
  Link2,
  LogOut,
  Menu,
  MonitorSmartphone,
  Package,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { App as CapacitorApp } from '@capacitor/app';
import { AnimatePresence, motion } from 'motion/react';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AdminLoginView } from './components/AdminLoginView';
import { AdminServerConsole, type AdminTab } from './components/AdminServerConsole';
import { ClientPromoBanner } from './components/ClientPromoBanner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SupabaseConnectView } from './components/SupabaseConnectView';
import {
  ensureDailyKeepalivePing,
  getSupabaseSetupStatus,
  pingServerKeepalive,
} from './lib/api';
import {
  clearAppCaches,
  completePendingCacheSweep,
  hydrateSupabaseConfigFromServer,
  isCapacitorNative,
  recordAdminSessionTarget,
  subscribeDatabaseDisconnected,
  subscribeSupabaseConfigChange,
} from './lib/supabaseClient';
import type { AdminSession } from './lib/types';

const ClientDashboardView = lazy(() =>
  import('./components/ClientDashboardView').then((m) => ({ default: m.ClientDashboardView }))
);
const PusatCoinView = lazy(() =>
  import('./components/PusatCoinView').then((m) => ({ default: m.PusatCoinView }))
);
const DocumentationView = lazy(() =>
  import('./components/DocumentationView').then((m) => ({ default: m.DocumentationView }))
);

type ActiveRoute = 'admin' | 'client' | 'pusat-coin' | 'docs';

const ADMIN_SESSION_STORAGE_KEY = 'cs_admin_session_v1';
const ACTIVE_ROUTE_STORAGE_KEY = 'cs_active_route_v1';
const ACTIVE_ADMIN_TAB_STORAGE_KEY = 'cs_active_admin_tab_v1';

function clearLegacyClientWaStorage(): void {
  try {
    localStorage.removeItem('cs_active_client_wa_v2');
    localStorage.removeItem('cs_active_client_wa_v1');
  } catch {
    // Abaikan
  }
  try {
    sessionStorage.removeItem('cs_active_client_wa_v2');
    sessionStorage.removeItem('cs_active_client_wa_v1');
  } catch {
    // Abaikan
  }
  try {
    if (typeof document !== 'undefined') {
      document.cookie = 'cs_active_client_wa_v2=; path=/; max-age=0; SameSite=Lax';
    }
  } catch {
    // Abaikan
  }
}

function readSavedAdminSession(): AdminSession | null {
  try {
    const raw =
      localStorage.getItem(ADMIN_SESSION_STORAGE_KEY) ||
      sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminSession;
    if (parsed && typeof parsed.token === 'string' && parsed.token.length >= 16 && parsed.username) {
      return parsed;
    }
  } catch {
    // Abaikan jika WebView memblokir storage
  }
  return null;
}

function readSavedRoute(): ActiveRoute {
  try {
    const raw = localStorage.getItem(ACTIVE_ROUTE_STORAGE_KEY);
    if (raw === 'admin' || raw === 'client' || raw === 'pusat-coin' || raw === 'docs') {
      return raw;
    }
  } catch {
    // Abaikan
  }
  return 'admin';
}

function readSavedAdminTab(): AdminTab {
  try {
    const raw = localStorage.getItem(ACTIVE_ADMIN_TAB_STORAGE_KEY);
    if (
      raw === 'dashboard' ||
      raw === 'orders' ||
      raw === 'customers' ||
      raw === 'packages' ||
      raw === 'connections' ||
      raw === 'settings'
    ) {
      return raw;
    }
  } catch {
    // Abaikan
  }
  return 'dashboard';
}

const ADMIN_TAB_LABELS: Record<AdminTab, string> = {
  dashboard: 'Dashboard',
  orders: 'Order Masuk',
  customers: 'Pelanggan',
  packages: 'Paket & QR Code',
  connections: 'Koneksi Client',
  settings: 'Pengaturan Server',
};

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(readSavedRoute);
  const [adminTab, setAdminTab] = useState<AdminTab>(readSavedAdminTab);
  const [adminSession, setAdminSession] = useState<AdminSession | null>(readSavedAdminSession);
  const [unauthView, setUnauthView] = useState<'connect' | 'login'>('connect');
  const [forceSupabaseConnect, setForceSupabaseConnect] = useState<boolean>(false);
  const [dbDisconnectNotice, setDbDisconnectNotice] = useState<string | null>(null);
  const [pendingOrderCount, setPendingOrderCount] = useState<number>(0);
  // Sengaja tidak disimpan permanen agar nomor WA client hilang saat halaman disegarkan (cegah pembelian ganda)
  const [activeWa, setActiveWa] = useState<string>('');
  const [highlightedPkgId, setHighlightedPkgId] = useState<string | null>(null);
  const [promoClickSeq, setPromoClickSeq] = useState<number>(0);

  // Sidebar di sebelah kiri: terbuka default di desktop, bisa disembunyikan/ditampilkan via tombol 3 garis
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState<boolean>(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);

  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const showingConnectScreen = forceSupabaseConnect || (!adminSession && unauthView === 'connect');
  const showingConnectScreenRef = useRef<boolean>(showingConnectScreen);
  const checkingConnRef = useRef<boolean>(false);
  useEffect(() => {
    showingConnectScreenRef.current = showingConnectScreen;
  }, [showingConnectScreen]);

  const checkDatabaseConnection = useCallback(async (allowNoticeUpdateWhileOnConnect = false) => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsOnline(false);
      setDbDisconnectNotice(
        'Koneksi internet perangkat terputus. Sambungkan jaringan lalu uji ulang koneksi Supabase.'
      );
      setForceSupabaseConnect(true);
      setMobileDrawerOpen(false);
      return;
    }

    if (showingConnectScreenRef.current && !allowNoticeUpdateWhileOnConnect) {
      return;
    }

    if (checkingConnRef.current) {
      return;
    }
    checkingConnRef.current = true;
    try {
      let ping = await pingServerKeepalive();
      if (!ping.ok && (typeof navigator === 'undefined' || navigator.onLine)) {
        // Coba ulang sekali setelah jeda singkat (menghindari false-positive saat WebView bangun dari Gallery/background Android)
        await new Promise((r) => window.setTimeout(r, 1200));
        ping = await pingServerKeepalive();
      }
      if (!ping.ok) {
        setDbDisconnectNotice(
          ping.detail || 'Koneksi ke database Supabase terputus. Silakan hubungkan kembali.'
        );
        setForceSupabaseConnect(true);
        setMobileDrawerOpen(false);
      } else {
        setDbDisconnectNotice(null);
        void ensureDailyKeepalivePing(false);
      }
    } finally {
      checkingConnRef.current = false;
    }
  }, []);

  useEffect(() => {
    let disposed = false;
    completePendingCacheSweep();
    clearLegacyClientWaStorage();

    // Di APK Capacitor native WebView, nonaktifkan Service Worker PWA agar chunk lama tidak bentrok setelah update APK
    try {
      if (isCapacitorNative() && 'serviceWorker' in navigator) {
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => {
            regs.forEach((reg) => reg.unregister().catch(() => {}));
          })
          .catch(() => {});
        if ('caches' in window) {
          caches
            .keys()
            .then((names) => {
              names.forEach((name) => caches.delete(name).catch(() => {}));
            })
            .catch(() => {});
        }
      }
    } catch {
      // Abaikan
    }

    // Cek kesiapan koneksi database saat aplikasi dibuka; jika terputus, tampilkan halaman Hubungkan dengan Supabase
    void hydrateSupabaseConfigFromServer(false).then(async () => {
      if (disposed) return;
      const status = await getSupabaseSetupStatus(true);
      if (disposed) return;
      if (!status.connected || !status.reachable || !status.schemaReady) {
        const hadConfiguredOrSession = Boolean(status.supabaseUrl || readSavedAdminSession());
        if (hadConfiguredOrSession) {
          setDbDisconnectNotice(
            status.detail || 'Koneksi ke database Supabase belum siap atau terputus.'
          );
        } else {
          setDbDisconnectNotice(null);
        }
        setForceSupabaseConnect(true);
        setMobileDrawerOpen(false);
      } else {
        setDbDisconnectNotice(null);
        void ensureDailyKeepalivePing(false);
      }
    });

    const unsubDbDisconnect = subscribeDatabaseDisconnected((reason) => {
      if (disposed) return;
      setDbDisconnectNotice(reason);
      setForceSupabaseConnect(true);
      setMobileDrawerOpen(false);
    });

    const unsubSupabaseCfg = subscribeSupabaseConfigChange(() => {
      if (disposed) return;
      const currentSaved = readSavedAdminSession();
      setAdminSession(currentSaved);
    });

    const goOnline = () => {
      setIsOnline(true);
      void checkDatabaseConnection(true);
    };
    const goOffline = () => {
      setIsOnline(false);
      setDbDisconnectNotice(
        'Koneksi internet terputus. Halaman Hubungkan dengan Supabase otomatis dibuka.'
      );
      setForceSupabaseConnect(true);
      setMobileDrawerOpen(false);
    };
    const handleWindowFocus = () => {
      void checkDatabaseConnection();
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        // Jaga tab & rute aktif saat berpindah sementara (mis. membuka Galeri untuk unggah QR Code)
        clearAppCaches({ preserveNavigation: true });
      } else if (document.visibilityState === 'visible') {
        void checkDatabaseConnection();
      }
    };
    const handleCloseCacheClear = () => {
      clearAppCaches({ preserveNavigation: false });
    };

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handleCloseCacheClear);
    window.addEventListener('beforeunload', handleCloseCacheClear);
    window.addEventListener('unload', handleCloseCacheClear);

    // Pemeriksaan berkala koneksi database tiap 30 detik selama aplikasi aktif
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void checkDatabaseConnection();
      }
    }, 30000);

    let capAppHandle: { remove: () => Promise<void> } | null = null;
    if (isCapacitorNative()) {
      void CapacitorApp.addListener('appStateChange', ({ isActive }) => {
        if (!isActive) {
          // Pertahankan tab/form aktif saat sistem Android membuka pemilih file QR/Poster
          clearAppCaches({ preserveNavigation: true });
        } else {
          completePendingCacheSweep();
          void checkDatabaseConnection();
        }
      })
        .then((handle) => {
          if (disposed) {
            void handle.remove().catch(() => {});
          } else {
            capAppHandle = handle;
          }
        })
        .catch(() => {});
    }

    return () => {
      disposed = true;
      unsubDbDisconnect();
      unsubSupabaseCfg();
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handleCloseCacheClear);
      window.removeEventListener('beforeunload', handleCloseCacheClear);
      window.removeEventListener('unload', handleCloseCacheClear);
      window.clearInterval(intervalId);
      if (capAppHandle) {
        void capAppHandle.remove().catch(() => {});
      }
    };
  }, [checkDatabaseConnection]);

  const handleChangeActiveWa = (normalizedWa: string) => {
    setActiveWa(normalizedWa);
  };

  const handleToggleSidebar = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileDrawerOpen((prev) => !prev);
    } else {
      setDesktopSidebarOpen((prev) => !prev);
    }
  };

  const navigateTo = (nextRoute: ActiveRoute, nextAdminTab?: AdminTab) => {
    setRoute(nextRoute);
    try {
      localStorage.setItem(ACTIVE_ROUTE_STORAGE_KEY, nextRoute);
    } catch {
      // Abaikan
    }
    if (nextAdminTab) {
      setAdminTab(nextAdminTab);
      try {
        localStorage.setItem(ACTIVE_ADMIN_TAB_STORAGE_KEY, nextAdminTab);
      } catch {
        // Abaikan
      }
    }
    setMobileDrawerOpen(false);
  };

  const handleLogout = () => {
    clearAppCaches({ preserveNavigation: false, includeAuth: true });
    setAdminSession(null);
    setPendingOrderCount(0);
    setForceSupabaseConnect(false);
    setDbDisconnectNotice(null);
    setRoute('admin');
    setAdminTab('dashboard');
    setUnauthView('login');
    setMobileDrawerOpen(false);
  };

  const currentBreadcrumb = (() => {
    if (showingConnectScreen) {
      return 'Hubungkan dengan Supabase';
    }
    if (!adminSession) {
      return 'Login Admin Server';
    }
    if (route === 'admin') return `Admin / ${ADMIN_TAB_LABELS[adminTab]}`;
    if (route === 'client') return 'Area Client / Dashboard Client';
    if (route === 'pusat-coin') return 'Area Client / Pusat Coin';
    return 'Sistem / Dokumentasi & SQL';
  })();

  const navItemClass = (active: boolean) =>
    `group flex min-h-[42px] w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-[13px] font-semibold transition-all whitespace-nowrap ${
      active
        ? 'bg-blue-700 text-white shadow-xs'
        : 'text-slate-600 hover:bg-slate-100/90 hover:text-slate-900'
    }`;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between px-3.5 py-4">
      <nav aria-label="Menu Navigasi Utama" className="space-y-5">
        {/* Menu Utama (Dashboard paling atas & default) */}
        <div className="space-y-1">
          <p className="px-3 pb-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
            Menu Utama
          </p>

          <button
            type="button"
            onClick={() => navigateTo('admin', 'dashboard')}
            className={navItemClass(route === 'admin' && adminTab === 'dashboard')}
          >
            <span className="flex items-center gap-3">
              <LayoutDashboard
                className={`h-4 w-4 shrink-0 ${
                  route === 'admin' && adminTab === 'dashboard'
                    ? 'text-white'
                    : 'text-slate-400 group-hover:text-blue-700'
                }`}
              />
              <span>Dashboard</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('admin', 'orders')}
            className={navItemClass(route === 'admin' && adminTab === 'orders')}
          >
            <span className="flex items-center gap-3">
              <BellRing
                className={`h-4 w-4 shrink-0 ${
                  route === 'admin' && adminTab === 'orders'
                    ? 'text-white'
                    : 'text-slate-400 group-hover:text-blue-700'
                }`}
              />
              <span>Order Masuk</span>
            </span>
            {pendingOrderCount > 0 && (
              <span
                className={`inline-flex min-w-[20px] items-center justify-center rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                  route === 'admin' && adminTab === 'orders'
                    ? 'bg-white/20 text-white'
                    : 'bg-red-600 text-white'
                }`}
              >
                {pendingOrderCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigateTo('admin', 'customers')}
            className={navItemClass(route === 'admin' && adminTab === 'customers')}
          >
            <span className="flex items-center gap-3">
              <Users
                className={`h-4 w-4 shrink-0 ${
                  route === 'admin' && adminTab === 'customers'
                    ? 'text-white'
                    : 'text-slate-400 group-hover:text-blue-700'
                }`}
              />
              <span>Pelanggan</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('admin', 'packages')}
            className={navItemClass(route === 'admin' && adminTab === 'packages')}
          >
            <span className="flex items-center gap-3">
              <Package
                className={`h-4 w-4 shrink-0 ${
                  route === 'admin' && adminTab === 'packages'
                    ? 'text-white'
                    : 'text-slate-400 group-hover:text-blue-700'
                }`}
              />
              <span>Paket & QR Code</span>
            </span>
          </button>
        </div>

        {/* Server & Integrasi */}
        <div className="space-y-1 border-t border-slate-100 pt-4">
          <p className="px-3 pb-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
            Server & Integrasi
          </p>

          <button
            type="button"
            onClick={() => navigateTo('admin', 'connections')}
            className={navItemClass(route === 'admin' && adminTab === 'connections')}
          >
            <span className="flex items-center gap-3">
              <Link2
                className={`h-4 w-4 shrink-0 ${
                  route === 'admin' && adminTab === 'connections'
                    ? 'text-white'
                    : 'text-slate-400 group-hover:text-blue-700'
                }`}
              />
              <span>Koneksi Client</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('admin', 'settings')}
            className={navItemClass(route === 'admin' && adminTab === 'settings')}
          >
            <span className="flex items-center gap-3">
              <Settings
                className={`h-4 w-4 shrink-0 ${
                  route === 'admin' && adminTab === 'settings'
                    ? 'text-white'
                    : 'text-slate-400 group-hover:text-blue-700'
                }`}
              />
              <span>Pengaturan Server</span>
            </span>
          </button>
        </div>

        {/* Simulasi Client & Panduan */}
        <div className="space-y-1 border-t border-slate-100 pt-4">
          <p className="px-3 pb-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
            Client & Panduan
          </p>

          <button
            type="button"
            onClick={() => navigateTo('client')}
            className={navItemClass(route === 'client')}
          >
            <span className="flex items-center gap-3">
              <MonitorSmartphone
                className={`h-4 w-4 shrink-0 ${
                  route === 'client' ? 'text-white' : 'text-slate-400 group-hover:text-blue-700'
                }`}
              />
              <span>Dashboard Client</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('pusat-coin')}
            className={navItemClass(route === 'pusat-coin')}
          >
            <span className="flex items-center gap-3">
              <ShoppingBag
                className={`h-4 w-4 shrink-0 ${
                  route === 'pusat-coin'
                    ? 'text-white'
                    : 'text-slate-400 group-hover:text-blue-700'
                }`}
              />
              <span>Pusat Coin</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('docs')}
            className={navItemClass(route === 'docs')}
          >
            <span className="flex items-center gap-3">
              <BookOpen
                className={`h-4 w-4 shrink-0 ${
                  route === 'docs' ? 'text-white' : 'text-slate-400 group-hover:text-blue-700'
                }`}
              />
              <span>Dokumentasi & SQL</span>
            </span>
          </button>
        </div>
      </nav>

      <div className="mt-6 space-y-3 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 text-xs text-slate-600">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900">{adminSession?.username}</p>
            <p className="truncate font-mono text-[11px] text-slate-500">Mahika Tech (Server Koin)</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Keluar Sesi</span>
        </button>
      </div>
    </div>
  );

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
          <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              {adminSession && !forceSupabaseConnect && (
                <button
                  type="button"
                  onClick={handleToggleSidebar}
                  aria-label="Sembunyikan atau tampilkan sidebar"
                  title="Sembunyikan / Tampilkan Sidebar"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700"
                >
                  <Menu className="h-4 w-4" />
                </button>
              )}

              <a
                href="#dashboard"
                onClick={(e) => {
                  e.preventDefault();
                  if (showingConnectScreen) {
                    return;
                  }
                  if (!adminSession) {
                    setUnauthView('connect');
                  } else {
                    navigateTo('admin', 'dashboard');
                  }
                }}
                className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-blue-700 whitespace-nowrap shrink-0"
              >
                <span className="h-9 w-9 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image_au5s1bau5s1bau5s_1f15be80.jfif"
                    alt="Mahika Tech (Server Koin)"
                    className="h-full w-full scale-[1.52] object-cover object-center"
                  />
                </span>
                <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="font-display font-extrabold text-blue-700">
                    Mahika <span className="text-red-600">Tech</span>
                  </span>
                  <span className="hidden text-xs font-semibold text-slate-500 sm:inline">
                    (Server Koin)
                  </span>
                </span>
              </a>

              {(adminSession || showingConnectScreen) && (
                <div className="hidden items-center gap-3 md:flex">
                  <span aria-hidden="true" className="h-4 w-px bg-slate-200" />
                  <span className="truncate text-xs font-medium text-slate-500">
                    {currentBreadcrumb}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <PWAInstallButton />
              {forceSupabaseConnect ? (
                <button
                  type="button"
                  onClick={() => {
                    setForceSupabaseConnect(false);
                    setDbDisconnectNotice(null);
                    if (!adminSession) setUnauthView('login');
                  }}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700 whitespace-nowrap shrink-0"
                >
                  {adminSession ? 'Kembali ke Aplikasi →' : 'Login Admin →'}
                </button>
              ) : !adminSession ? (
                unauthView === 'connect' ? (
                  <button
                    type="button"
                    onClick={() => setUnauthView('login')}
                    className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700 whitespace-nowrap shrink-0"
                  >
                    Login Admin →
                  </button>
                ) : null
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      route === 'pusat-coin'
                        ? navigateTo('admin', 'dashboard')
                        : navigateTo('pusat-coin')
                    }
                    className="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                  >
                    {route === 'pusat-coin' ? 'Dashboard' : 'Pusat Coin'}
                  </button>
                  {!desktopSidebarOpen && (
                    <button
                      type="button"
                      onClick={handleLogout}
                      title="Keluar Sesi"
                      aria-label="Keluar Sesi"
                      className="hidden lg:inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-red-200 bg-white text-red-700 transition-colors hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {adminSession &&
            !forceSupabaseConnect &&
            (route === 'client' || route === 'pusat-coin') && (
              <ClientPromoBanner
                onSelectPromoPackage={(pkg) => {
                  setHighlightedPkgId(pkg.id);
                  setPromoClickSeq((n) => n + 1);
                  navigateTo('pusat-coin');
                }}
              />
            )}
        </header>

        {!isOnline && (
          <div
            role="alert"
            className="border-b border-red-200 bg-red-600 px-4 py-2.5 text-center text-xs font-semibold text-white"
          >
            <span className="inline-flex items-center gap-2">
              <WifiOff className="h-4 w-4" />
              Koneksi internet terputus. Aplikasi tetap aman; sambungkan jaringan lalu tekan Tes Koneksi.
            </span>
          </div>
        )}

        <div className="flex flex-1">
          {/* Desktop Left Sidebar (Hanya tampil setelah Admin Login & koneksi database aktif) */}
          {adminSession && !forceSupabaseConnect && desktopSidebarOpen && (
            <aside
              aria-label="Sidebar Navigasi"
              className="hidden lg:block w-64 shrink-0 border-r border-slate-200 bg-white"
            >
              <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
                {sidebarContent}
              </div>
            </aside>
          )}

          {/* Mobile / Tablet Slide-Over Drawer Left Sidebar (Hanya tampil setelah Admin Login & koneksi database aktif) */}
          {adminSession && !forceSupabaseConnect && mobileDrawerOpen && (
            <div className="fixed inset-0 z-50 flex lg:hidden">
              <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
                onClick={() => setMobileDrawerOpen(false)}
              />
              <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-xl">
                <div className="flex h-14 items-center justify-between border-b border-slate-200 px-4">
                  <span className="font-display text-sm font-extrabold text-blue-700">
                    Mahika <span className="text-red-600">Tech</span>{' '}
                    <span className="text-[11px] font-semibold text-slate-500">(Server Koin)</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    aria-label="Tutup sidebar"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto">{sidebarContent}</div>
              </aside>
            </div>
          )}

          {/* Main Content Viewport */}
          <main className="flex-1 min-w-0">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={
                    showingConnectScreen
                      ? 'supabase-connect'
                      : !adminSession
                      ? `unauth-${unauthView}`
                      : route === 'admin'
                      ? `admin-${adminTab}`
                      : route
                  }
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  {showingConnectScreen ? (
                    <SupabaseConnectView
                      disconnectNotice={dbDisconnectNotice}
                      continueLabel={adminSession ? 'Lanjut ke Aplikasi' : 'Lanjut ke Login Admin'}
                      onContinueToLogin={() => {
                        setForceSupabaseConnect(false);
                        setDbDisconnectNotice(null);
                        if (!adminSession) {
                          setUnauthView('login');
                        }
                      }}
                    />
                  ) : !adminSession ? (
                    <AdminLoginView
                      onOpenSupabaseConnect={() => setUnauthView('connect')}
                      onLoginSuccess={(s) => {
                        if (!s || typeof s.token !== 'string' || s.token.length < 16) return;
                        try {
                          localStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(s));
                          recordAdminSessionTarget();
                        } catch {
                          // Abaikan jika WebView memblokir localStorage
                        }
                        setForceSupabaseConnect(false);
                        setDbDisconnectNotice(null);
                        setAdminSession(s);
                        setRoute('admin');
                        setAdminTab('dashboard');
                      }}
                    />
                  ) : (
                    <Suspense
                      fallback={
                        <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-xs font-medium text-slate-500">
                          Memuat modul aplikasi...
                        </div>
                      }
                    >
                      {route === 'admin' && (
                        <AdminServerConsole
                          session={adminSession}
                          initialTab={adminTab}
                          onTabChange={(t) => {
                            setAdminTab(t);
                            try {
                              localStorage.setItem(ACTIVE_ADMIN_TAB_STORAGE_KEY, t);
                            } catch {
                              // Abaikan
                            }
                          }}
                          onPendingCountChange={setPendingOrderCount}
                          onSessionExpired={handleLogout}
                        />
                      )}

                      {route === 'client' && (
                        <ClientDashboardView
                          activeWa={activeWa}
                          onChangeActiveWa={handleChangeActiveWa}
                          onGoToPusatCoin={() => navigateTo('pusat-coin')}
                        />
                      )}

                      {route === 'pusat-coin' && (
                        <PusatCoinView
                          activeWa={activeWa}
                          onChangeActiveWa={handleChangeActiveWa}
                          onBackToDashboard={() => navigateTo('client')}
                          highlightedPkgId={highlightedPkgId}
                          promoClickSeq={promoClickSeq}
                        />
                      )}

                      {route === 'docs' && <DocumentationView />}
                    </Suspense>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  );
}
