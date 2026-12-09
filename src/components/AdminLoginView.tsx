import {
  AlertCircle,
  CheckCircle2,
  Database,
  Eye,
  EyeOff,
  Globe,
  Lock,
  RefreshCw,
  ShieldCheck,
  User,
} from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { adminLogin, pingServerKeepalive, type ServerKeepaliveStatus } from '../lib/api';
import {
  getActiveSupabaseUrl,
  getApiBaseUrl,
  isCapacitorNative,
  isSupabaseReady,
  setCustomServerUrl,
  subscribeSupabaseConfigChange,
} from '../lib/supabaseClient';
import type { AdminSession } from '../lib/types';

interface AdminLoginViewProps {
  onLoginSuccess: (session: AdminSession) => void;
  onOpenSupabaseConnect?: () => void;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({
  onLoginSuccess,
  onOpenSupabaseConnect,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [supabaseReady, setSupabaseReady] = useState<boolean>(() => isSupabaseReady());
  const [supabaseUrlLabel, setSupabaseUrlLabel] = useState<string>(() => getActiveSupabaseUrl());

  const [checkingConn, setCheckingConn] = useState(false);
  const [connStatus, setConnStatus] = useState<ServerKeepaliveStatus | null>(null);
  const [showServerConfig, setShowServerConfig] = useState<boolean>(
    () => isCapacitorNative() && !isSupabaseReady() && !getApiBaseUrl()
  );
  const [serverUrlInput, setServerUrlInput] = useState<string>(() => getApiBaseUrl());
  const [serverSaveMsg, setServerSaveMsg] = useState<string | null>(null);

  const runHealthCheck = useCallback(async () => {
    setCheckingConn(true);
    try {
      const res = await pingServerKeepalive();
      setConnStatus(res);
      setSupabaseReady(isSupabaseReady());
      setSupabaseUrlLabel(getActiveSupabaseUrl());
      if (res.mode === 'unconfigured') {
        setShowServerConfig(true);
      }
    } finally {
      setCheckingConn(false);
    }
  }, []);

  useEffect(() => {
    void runHealthCheck();
    const unsub = subscribeSupabaseConfigChange(() => {
      setSupabaseReady(isSupabaseReady());
      setSupabaseUrlLabel(getActiveSupabaseUrl());
    });
    return unsub;
  }, [runHealthCheck]);

  const handleSaveServerUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerSaveMsg(null);
    setErrorMsg(null);
    const trimmed = serverUrlInput.trim();
    if (!trimmed) {
      setCustomServerUrl('');
      setServerSaveMsg('Alamat server kustom dihapus.');
      await runHealthCheck();
      return;
    }
    const saved = setCustomServerUrl(trimmed);
    if (!saved) {
      setErrorMsg('Alamat server tidak valid. Gunakan URL HTTPS resmi (contoh: https://domain-server.app).');
      return;
    }
    setServerUrlInput(saved);
    setServerSaveMsg(`Alamat server tersimpan: ${saved}`);
    await runHealthCheck();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg(null);
    setLoading(true);
    try {
      const session = await adminLogin(username.trim(), password);
      onLoginSuccess(session);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal melakukan autentikasi admin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-4 sm:py-8">
      {/* Brand Showcase di Atas Halaman Login */}
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="relative overflow-hidden rounded-3xl bg-white p-1.5 shadow-md ring-1 ring-slate-200/90">
          <div className="h-40 w-40 overflow-hidden rounded-2xl bg-slate-50 sm:h-48 sm:w-48">
            <img
              src="/assets/aistudio/Gemini_Generated_Image_au5s1bau5s1bau5s_1f15be80.jfif"
              alt="Logo Mahika Tech (Server Koin)"
              className="h-full w-full scale-[1.48] object-cover object-center"
            />
          </div>
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-900">
          Mahika Tech
        </h2>
        <div
          aria-hidden="true"
          className="mt-1.5 h-0.5 w-16 rounded-full bg-gradient-to-r from-blue-700 to-red-600"
        />
        <p className="mt-1.5 text-xs font-semibold text-slate-600">(Server Koin)</p>
      </div>

      {/* Kartu Form Login */}
      <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-blue-700 via-blue-600 to-red-600"
        />
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-slate-900">
                  Login Admin Server
                </h1>
                <p className="text-xs text-slate-500">
                  Masuk untuk mengelola server coin &amp; pelanggan
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {onOpenSupabaseConnect && (
                <button
                  type="button"
                  onClick={onOpenSupabaseConnect}
                  title="Kelola koneksi database Supabase"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-800 transition-colors hover:bg-blue-100 whitespace-nowrap shrink-0"
                >
                  <Database className="h-3.5 w-3.5" />
                  Supabase
                </button>
              )}
              {!supabaseReady && (
                <button
                  type="button"
                  onClick={() => setShowServerConfig((prev) => !prev)}
                  title="Atur alamat server backend"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Server
                </button>
              )}
            </div>
          </div>

          {supabaseUrlLabel && connStatus?.ok && (
            <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-[11px] text-emerald-900">
              <span className="flex items-center gap-1.5 truncate font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                <span className="truncate font-mono">{supabaseUrlLabel}</span>
              </span>
              {onOpenSupabaseConnect && (
                <button
                  type="button"
                  onClick={onOpenSupabaseConnect}
                  className="font-semibold text-emerald-800 hover:underline whitespace-nowrap shrink-0"
                >
                  Ganti
                </button>
              )}
            </div>
          )}

          {connStatus && !connStatus.ok && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950 space-y-2"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div className="space-y-1">
                  <p className="font-semibold">Koneksi Server Belum Siap</p>
                  <p className="leading-relaxed text-amber-900">{connStatus.detail}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={runHealthCheck}
                  disabled={checkingConn}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-60"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${checkingConn ? 'animate-spin' : ''}`} />
                  {checkingConn ? 'Memeriksa Koneksi...' : 'Cek Koneksi Server'}
                </button>
                {onOpenSupabaseConnect && (
                  <button
                    type="button"
                    onClick={onOpenSupabaseConnect}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-amber-700 px-3 py-1 text-[11px] font-semibold text-white hover:bg-amber-800"
                  >
                    <Database className="h-3.5 w-3.5" />
                    Hubungkan Supabase
                  </button>
                )}
              </div>
            </div>
          )}

          {showServerConfig && !supabaseReady && (
            <form
              onSubmit={handleSaveServerUrl}
              className="mb-5 space-y-2.5 rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 text-xs"
            >
              <p className="font-semibold text-slate-900">
                Alamat Server Backend (Untuk APK Tanpa Supabase)
              </p>
              <p className="text-[11px] leading-relaxed text-slate-600">
                Jika build APK belum menyertakan variabel Supabase, masukkan URL server HTTPS aplikasi web Anda agar APK terhubung ke backend.
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="url"
                  value={serverUrlInput}
                  onChange={(e) => setServerUrlInput(e.target.value)}
                  placeholder="https://server-anda.run.app"
                  className="min-h-[40px] flex-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[40px] rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  Simpan &amp; Tes
                </button>
              </div>
              {serverSaveMsg && (
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  {serverSaveMsg}
                </p>
              )}
            </form>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-username" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Username Admin
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="admin-username"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username admin"
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Password Admin
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password admin"
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-12 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Memproses Login...' : 'Masuk ke Panel Server'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
