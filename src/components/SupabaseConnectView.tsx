import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardPaste,
  Copy,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Layers,
  Mail,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { Clipboard } from '@capacitor/clipboard';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  connectSupabaseWithToken,
  disconnectSupabaseConnection,
  getSupabaseSetupStatus,
  initializeSupabaseSchema,
  selectSupabaseProject,
  verifySupabaseDatabaseConnection,
  type SupabaseProjectSummary,
  type SupabaseSetupStatus,
} from '../lib/api';
import {
  getActiveSupabaseMeta,
  getApiBaseUrl,
  getSavedSupabaseEmails,
  isCapacitorNative,
  isSupabaseReady,
  removeSavedSupabaseEmail,
  saveRecentSupabaseEmail,
  setCustomServerUrl,
  subscribeSupabaseConfigChange,
} from '../lib/supabaseClient';

interface SupabaseConnectViewProps {
  onContinueToLogin: () => void;
  disconnectNotice?: string | null;
  continueLabel?: string;
}

export const SupabaseConnectView: React.FC<SupabaseConnectViewProps> = ({
  onContinueToLogin,
  disconnectNotice = null,
  continueLabel = 'Lanjut ke Login Admin',
}) => {
  const initialMeta = getActiveSupabaseMeta();
  const [savedEmails, setSavedEmails] = useState<string[]>(() => getSavedSupabaseEmails());
  const [email, setEmail] = useState<string>(() => {
    if (initialMeta.email) return initialMeta.email;
    const recents = getSavedSupabaseEmails();
    return recents[0] || '';
  });

  const [accessToken, setAccessToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [connectSessionId, setConnectSessionId] = useState('');
  const [projects, setProjects] = useState<SupabaseProjectSummary[]>([]);
  const [selectedRef, setSelectedRef] = useState<string>(initialMeta.projectRef || '');

  const [statusInfo, setStatusInfo] = useState<SupabaseSetupStatus | null>(null);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [selectingRef, setSelectingRef] = useState<string | null>(null);
  const [installingSchema, setInstallingSchema] = useState(false);
  const [verifyingManual, setVerifyingManual] = useState(false);

  const [showManualSection, setShowManualSection] = useState(false);
  const [manualUrl, setManualUrl] = useState(() => initialMeta.url || '');
  const [manualAnonKey, setManualAnonKey] = useState(() => initialMeta.anonKey || '');
  const [serverUrlInput, setServerUrlInput] = useState(() => getApiBaseUrl());

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const tokenInputRef = useRef<HTMLInputElement | null>(null);

  const refreshConnectionStatus = useCallback(async (probe = true) => {
    setCheckingStatus(true);
    try {
      const status = await getSupabaseSetupStatus(probe);
      setStatusInfo(status);
      const meta = getActiveSupabaseMeta();
      if (meta.url) setManualUrl(meta.url);
      if (meta.anonKey) setManualAnonKey(meta.anonKey);
      if (meta.projectRef) setSelectedRef(meta.projectRef);
      if (meta.email) {
        setEmail((prev) => prev || meta.email);
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memeriksa status koneksi database.',
      });
    } finally {
      setCheckingStatus(false);
    }
  }, []);

  useEffect(() => {
    void refreshConnectionStatus(true);
    const unsub = subscribeSupabaseConfigChange(() => {
      const meta = getActiveSupabaseMeta();
      if (meta.url) setManualUrl(meta.url);
      if (meta.anonKey) setManualAnonKey(meta.anonKey);
      if (meta.projectRef) setSelectedRef(meta.projectRef);
      setSavedEmails(getSavedSupabaseEmails());
    });
    return unsub;
  }, [refreshConnectionStatus]);

  const handleSelectEmailChip = (picked: string) => {
    setEmail(picked);
    const updated = saveRecentSupabaseEmail(picked);
    setSavedEmails(updated);
    setFeedback({
      type: 'info',
      text: `Email akun dipilih: ${picked}. Klik "Buka Halaman Token Supabase" lalu salin token Anda.`,
    });
  };

  const handleRemoveEmailChip = (target: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = removeSavedSupabaseEmail(target);
    setSavedEmails(updated);
    if (email === target) {
      setEmail(updated[0] || '');
    }
  };

  const readClipboardTextCompat = useCallback(async (): Promise<string> => {
    if (isCapacitorNative()) {
      try {
        const res = await Clipboard.read();
        if (typeof res?.value === 'string') {
          return res.value.trim();
        }
      } catch {
        // Lanjut ke Web Clipboard API bila plugin gagal
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard?.readText) {
      return (await navigator.clipboard.readText()).trim();
    }
    throw new Error('CLIPBOARD_UNSUPPORTED');
  }, []);

  const handleCopyEmail = () => {
    const clean = email.trim().toLowerCase();
    if (!clean) return;
    saveRecentSupabaseEmail(clean);
    setSavedEmails(getSavedSupabaseEmails());
    if (isCapacitorNative()) {
      Clipboard.write({ string: clean }).catch(() => {
        navigator.clipboard?.writeText(clean).catch(() => {});
      });
    } else {
      navigator.clipboard?.writeText(clean).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSelectProject = useCallback(
    async (sessionId: string, project: SupabaseProjectSummary, cleanEmail: string) => {
      setSelectingRef(project.ref);
      setFeedback(null);
      try {
        const res = await selectSupabaseProject(sessionId, project.ref, project.name, cleanEmail);
        setSelectedRef(res.projectRef);
        setManualUrl(res.supabaseUrl);
        setManualAnonKey(res.supabaseAnonKey);
        setStatusInfo({
          connected: res.connected,
          source: 'runtime',
          supabaseUrl: res.supabaseUrl,
          projectRef: res.projectRef,
          projectName: res.projectName,
          email: res.email,
          reachable: res.reachable,
          schemaReady: res.schemaReady,
          server_time_jakarta: res.server_time_jakarta,
          detail: res.detail,
        });
        setFeedback({
          type: res.schemaReady ? 'success' : 'info',
          text: res.schemaReady
            ? `Berhasil terhubung ke ${res.projectName} (${res.supabaseUrl}). Database siap digunakan!`
            : res.detail,
        });
      } catch (err) {
        setFeedback({
          type: 'error',
          text: err instanceof Error ? err.message : 'Gagal memilih proyek Supabase.',
        });
      } finally {
        setSelectingRef(null);
      }
    },
    []
  );

  const handleFetchProjects = useCallback(
    async (tokenOverride?: string) => {
      const tokenToUse = (tokenOverride ?? accessToken).trim();
      const emailClean = email.trim().toLowerCase();
      if (emailClean && emailClean.includes('@')) {
        setSavedEmails(saveRecentSupabaseEmail(emailClean));
      }

      if (tokenToUse.length < 16) {
        setFeedback({
          type: 'error',
          text: 'Masukkan atau tempel Personal Access Token Supabase (biasanya diawali sbp_...) terlebih dahulu.',
        });
        tokenInputRef.current?.focus();
        return;
      }

      setLoadingProjects(true);
      setFeedback(null);
      try {
        const res = await connectSupabaseWithToken(emailClean, tokenToUse);
        setConnectSessionId(res.connectSessionId);
        setProjects(res.projects);

        if (res.projects.length === 0) {
          setFeedback({
            type: 'info',
            text: 'Token valid, tetapi belum ada proyek di akun Supabase ini. Buat 1 proyek di dashboard Supabase lalu muat ulang.',
          });
        } else if (res.projects.length === 1) {
          await handleSelectProject(res.connectSessionId, res.projects[0], emailClean);
        } else {
          setFeedback({
            type: 'success',
            text: `Ditemukan ${res.projects.length} proyek Supabase. Pilih salah satu proyek di bawah untuk menghubungkan database.`,
          });
        }
      } catch (err) {
        setFeedback({
          type: 'error',
          text: err instanceof Error ? err.message : 'Gagal memverifikasi token Supabase.',
        });
      } finally {
        setLoadingProjects(false);
      }
    },
    [accessToken, email, handleSelectProject]
  );

  const handleOneClickPasteToken = async () => {
    setFeedback(null);
    try {
      const clipText = await readClipboardTextCompat();
      if (!clipText) {
        tokenInputRef.current?.focus();
        setFeedback({
          type: 'info',
          text: 'Clipboard kosong. Salin token sbp_... dari halaman Account Tokens Supabase terlebih dahulu.',
        });
        return;
      }
      setAccessToken(clipText);
      if (clipText.startsWith('sbp_') || clipText.length >= 24) {
        await handleFetchProjects(clipText);
      } else {
        setFeedback({
          type: 'info',
          text: 'Teks berhasil ditempel. Pastikan token Supabase lengkap lalu klik Hubungkan.',
        });
      }
    } catch {
      tokenInputRef.current?.focus();
      setFeedback({
        type: 'info',
        text: 'Izin tempel otomatis belum tersedia di browser. Silakan tekan tahan pada kolom Token lalu pilih Tempel.',
      });
    }
  };

  const handleInstallSchema = async () => {
    const targetRef = selectedRef || statusInfo?.projectRef || '';
    if (!connectSessionId || !targetRef) {
      setFeedback({
        type: 'error',
        text: 'Tempel ulang Token Akun Supabase Anda di Langkah 2 untuk memasang skema database otomatis.',
      });
      return;
    }
    setInstallingSchema(true);
    setFeedback(null);
    try {
      const res = await initializeSupabaseSchema(connectSessionId, targetRef);
      await refreshConnectionStatus(true);
      setFeedback({
        type: res.schemaReady ? 'success' : 'info',
        text: res.detail,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memasang skema database.',
      });
    } finally {
      setInstallingSchema(false);
    }
  };

  const handlePasteToField = async (setter: (val: string) => void, label: string) => {
    try {
      const txt = await readClipboardTextCompat();
      if (!txt) {
        setFeedback({ type: 'info', text: `Clipboard kosong saat menempel ${label}.` });
        return;
      }
      setter(txt);
      setFeedback({ type: 'success', text: `${label} berhasil ditempel.` });
    } catch {
      setFeedback({
        type: 'info',
        text: `Silakan tempel ${label} secara manual ke kolom input.`,
      });
    }
  };

  const handleManualConnectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyingManual(true);
    setFeedback(null);
    try {
      const cleanServer = serverUrlInput.trim();
      if (cleanServer) {
        const savedSrv = setCustomServerUrl(cleanServer);
        if (!savedSrv) {
          throw new Error('Alamat server HTTPS tidak valid.');
        }
        setServerUrlInput(savedSrv);
      }

      if (manualUrl.trim() || manualAnonKey.trim()) {
        const res = await verifySupabaseDatabaseConnection(
          manualUrl.trim(),
          manualAnonKey.trim(),
          '',
          email.trim().toLowerCase()
        );
        setStatusInfo({
          connected: res.reachable,
          source: 'runtime',
          supabaseUrl: res.supabaseUrl,
          projectRef: res.supabaseUrl.replace(/^https:\/\//, '').split('.')[0] || '',
          projectName: '',
          email: email.trim().toLowerCase(),
          reachable: res.reachable,
          schemaReady: res.schemaReady,
          server_time_jakarta: res.server_time_jakarta,
          detail: res.detail,
        });
        setFeedback({
          type: res.reachable && res.schemaReady ? 'success' : res.reachable ? 'info' : 'error',
          text: res.detail,
        });
      } else {
        await refreshConnectionStatus(true);
        setFeedback({
          type: 'success',
          text: 'Alamat server diperbarui dan koneksi diperiksa.',
        });
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal menghubungkan ke database Supabase.',
      });
    } finally {
      setVerifyingManual(false);
    }
  };

  const handleDisconnect = async () => {
    setFeedback(null);
    await disconnectSupabaseConnection(connectSessionId);
    setConnectSessionId('');
    setProjects([]);
    setSelectedRef('');
    setManualUrl('');
    setManualAnonKey('');
    await refreshConnectionStatus(true);
    setFeedback({
      type: 'info',
      text: 'Koneksi runtime dilepas. Anda dapat menghubungkan proyek Supabase lain.',
    });
  };

  const isConnectedAndReady = Boolean(statusInfo?.connected && statusInfo?.schemaReady);
  const isConnectedNeedsSchema = Boolean(statusInfo?.connected && !statusInfo?.schemaReady);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center py-3 sm:py-6">
      {/* Header Identitas Aplikasi */}
      <div className="mb-5 flex flex-col items-center text-center">
        <div className="relative overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200/90">
          <div className="h-20 w-20 overflow-hidden rounded-xl bg-slate-50 sm:h-24 sm:w-24">
            <img
              src="/assets/aistudio/Gemini_Generated_Image_au5s1bau5s1bau5s_1f15be80.jfif"
              alt="Logo Mahika Tech (Server Koin)"
              className="h-full w-full scale-[1.48] object-cover object-center"
            />
          </div>
        </div>
        <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900">
          Hubungkan dengan Supabase
        </h1>
        <div
          aria-hidden="true"
          className="mt-1.5 h-0.5 w-16 rounded-full bg-gradient-to-r from-blue-700 to-red-600"
        />
        <p className="mt-2 max-w-lg text-xs leading-relaxed text-slate-600">
          Pilih atau isi email akun Supabase Anda, buka halaman token, tempel token dengan sekali klik, lalu pastikan koneksi database siap sebelum masuk ke Panel Admin.
        </p>
      </div>

      {/* Peringatan Otomatis Saat Koneksi Database Terputus */}
      {disconnectNotice && !isConnectedAndReady && (
        <div
          role="alert"
          className="mb-4 flex w-full items-start gap-3 rounded-2xl border border-red-200 bg-red-50/95 p-4 text-xs text-red-950 shadow-xs"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
            <AlertCircle className="h-4 w-4" />
          </div>
          <div className="min-w-0 space-y-1">
            <p className="font-bold text-red-900">Koneksi Database Terputus</p>
            <p className="leading-relaxed text-red-800">{disconnectNotice}</p>
            <p className="text-[11px] font-medium text-red-700">
              Halaman ini otomatis ditampilkan agar Anda dapat memeriksa jaringan atau menghubungkan ulang proyek Supabase.
            </p>
          </div>
        </div>
      )}

      {/* Banner Status Koneksi Database Saat Ini */}
      <div className="mb-4 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                checkingStatus
                  ? 'bg-slate-100 text-slate-600'
                  : isConnectedAndReady
                  ? 'bg-emerald-600 text-white'
                  : isConnectedNeedsSchema
                  ? 'bg-amber-500 text-white'
                  : 'bg-slate-900 text-white'
              }`}
            >
              {checkingStatus ? (
                <RefreshCw className="h-5 w-5 animate-spin" />
              ) : isConnectedAndReady ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <Database className="h-5 w-5" />
              )}
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs font-bold text-slate-900">
                {checkingStatus
                  ? 'Memeriksa Koneksi Database Supabase...'
                  : isConnectedAndReady
                  ? 'Database Supabase Terhubung & Siap'
                  : isConnectedNeedsSchema
                  ? 'Terhubung — Skema Database Perlu Dipasang'
                  : 'Belum Terhubung ke Supabase'}
              </p>
              {statusInfo?.supabaseUrl ? (
                <p className="truncate font-mono text-[11px] font-semibold text-blue-700">
                  {statusInfo.supabaseUrl}
                </p>
              ) : null}
              <p className="text-[11px] leading-relaxed text-slate-500">
                {statusInfo?.detail || 'Hubungkan proyek Supabase Anda menggunakan langkah di bawah ini.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void refreshConnectionStatus(true)}
              disabled={checkingStatus}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${checkingStatus ? 'animate-spin' : ''}`} />
              Tes Koneksi
            </button>

            <button
              type="button"
              onClick={onContinueToLogin}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                isConnectedAndReady
                  ? 'bg-blue-700 text-white hover:bg-blue-800 shadow-xs'
                  : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>
                {isConnectedAndReady
                  ? continueLabel
                  : continueLabel === 'Lanjut ke Aplikasi'
                  ? 'Kembali ke Aplikasi'
                  : 'Lewati ke Login'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {isConnectedNeedsSchema && (
          <div className="flex flex-col gap-2 border-t border-amber-200 bg-amber-50/90 px-4 py-3 text-xs text-amber-950 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <p className="leading-relaxed">
                Tabel dan fungsi RPC (<code className="font-mono">supabase/schema.sql</code>) belum terpasang lengkap di proyek ini.
              </p>
            </div>
            {connectSessionId && (
              <button
                type="button"
                onClick={handleInstallSchema}
                disabled={installingSchema}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-amber-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-800 disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <Sparkles className={`h-3.5 w-3.5 ${installingSchema ? 'animate-pulse' : ''}`} />
                {installingSchema ? 'Memasang Skema...' : 'Pasang Skema Otomatis'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Pesan Umpan Balik */}
      {feedback && (
        <div
          role="alert"
          className={`mb-4 flex w-full items-start gap-2.5 rounded-xl border p-3.5 text-xs font-medium ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : feedback.type === 'error'
              ? 'border-red-200 bg-red-50 text-red-900'
              : 'border-blue-200 bg-blue-50 text-blue-900'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span className="leading-relaxed">{feedback.text}</span>
        </div>
      )}

      {/* Kartu Onboarding 3 Langkah */}
      <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-blue-700 via-blue-600 to-red-600"
        />

        <div className="divide-y divide-slate-100 p-5 sm:p-6 space-y-5">
          {/* LANGKAH 1: PILIH / MASUKKAN EMAIL & MENUJU HALAMAN TOKEN */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-700 font-mono text-xs font-bold text-white">
                  1
                </span>
                <h2 className="text-sm font-bold text-slate-900">
                  Pilih atau Masukkan Email Akun Supabase
                </h2>
              </div>
              {email.trim() && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {copiedEmail ? (
                    <Check className="h-3 w-3 text-emerald-700" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copiedEmail ? 'Tersalin' : 'Salin Email'}
                </button>
              )}
            </div>

            {savedEmails.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-500">
                  Pilih cepat email tersimpan:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {savedEmails.map((item) => {
                    const active = email.trim().toLowerCase() === item;
                    return (
                      <div
                        key={item}
                        className={`inline-flex items-center rounded-lg border text-xs transition-colors ${
                          active
                            ? 'border-blue-700 bg-blue-50 text-blue-800'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectEmailChip(item)}
                          className="px-2.5 py-1.5 font-mono text-[11px] font-semibold"
                        >
                          {item}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleRemoveEmailChip(item, e)}
                          aria-label={`Hapus ${item} dari daftar cepat`}
                          className="pr-2 text-slate-400 hover:text-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="supabase-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Isi manual email akun Supabase (contoh: nama@gmail.com)"
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>

              <a
                href="https://supabase.com/dashboard/account/tokens"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  const clean = email.trim().toLowerCase();
                  if (clean && clean.includes('@')) {
                    setSavedEmails(saveRecentSupabaseEmail(clean));
                  }
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>Buka Halaman Token</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span>
                {email.trim() ? (
                  <>
                    Akun dipilih:{' '}
                    <strong className="font-mono text-slate-800">{email.trim()}</strong> · Klik
                    &ldquo;Generate new token&rdquo; lalu salin kode <code className="font-mono">sbp_...</code>
                  </>
                ) : (
                  'Klik "Buka Halaman Token" untuk langsung menuju pembuatan Access Token (sbp_...) di Supabase.'
                )}
              </span>
              <a
                href="https://supabase.com/dashboard/sign-in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline whitespace-nowrap"
              >
                <span>Ganti / Login Akun Email</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </section>

          {/* LANGKAH 2: TEMPEL TOKEN SEKALI KLIK */}
          <section className="pt-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-700 font-mono text-xs font-bold text-white">
                2
              </span>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Tempel Token Supabase (Sekali Klik)
                </h2>
                <p className="text-[11px] text-slate-500">
                  Token langsung terhubung secara aman ke Supabase untuk memuat daftar proyek dan mengambil Anon Key publik otomatis (berfungsi di Web &amp; APK Android).
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleFetchProjects();
              }}
              className="space-y-3"
            >
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    ref={tokenInputRef}
                    type={showToken ? 'text' : 'password'}
                    value={accessToken}
                    onChange={(e) => setAccessToken(e.target.value)}
                    placeholder="Tempel Supabase Access Token (sbp_...)"
                    autoComplete="off"
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-11 font-mono text-xs text-slate-900 placeholder:font-sans placeholder:text-sm placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowToken((prev) => !prev)}
                    aria-label={showToken ? 'Sembunyikan token' : 'Tampilkan token'}
                    className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                  >
                    {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => void handleOneClickPasteToken()}
                  disabled={loadingProjects}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-800 transition-colors hover:bg-blue-100 disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <ClipboardPaste className="h-4 w-4" />
                  <span>Tempel Sekali Klik</span>
                </button>
              </div>

              <button
                type="submit"
                disabled={loadingProjects}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loadingProjects ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Menghubungkan ke Akun Supabase...</span>
                  </>
                ) : (
                  <>
                    <Database className="h-4 w-4" />
                    <span>Hubungkan &amp; Muat Proyek Supabase</span>
                  </>
                )}
              </button>
            </form>
          </section>

          {/* LANGKAH 3: PILIH PROYEK SUPABASE */}
          {projects.length > 0 && (
            <section className="pt-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-600 font-mono text-xs font-bold text-white">
                  3
                </span>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Pilih Proyek Database Supabase ({projects.length})
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Klik proyek yang ingin dipakai oleh Mahika Tech (Server Koin).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {projects.map((proj) => {
                  const isSelected = selectedRef === proj.ref && statusInfo?.connected;
                  const isBusy = selectingRef === proj.ref;
                  return (
                    <button
                      key={proj.ref}
                      type="button"
                      disabled={Boolean(selectingRef)}
                      onClick={() =>
                        void handleSelectProject(connectSessionId, proj, email.trim().toLowerCase())
                      }
                      className={`flex flex-col justify-between gap-2 rounded-xl border p-3.5 text-left transition-all ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-600/15'
                          : 'border-slate-200 bg-white hover:border-blue-600 hover:bg-blue-50/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900">{proj.name}</p>
                          <p className="truncate font-mono text-[11px] text-slate-500">
                            {proj.ref}.supabase.co
                          </p>
                        </div>
                        <span
                          className={`shrink-0 text-[10px] font-bold uppercase ${
                            proj.status.includes('ACTIVE') ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {proj.status}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[11px]">
                        <span className="font-mono text-slate-500">Region: {proj.region}</span>
                        <span className="font-semibold text-blue-700">
                          {isBusy
                            ? 'Menghubungkan...'
                            : isSelected
                            ? 'Terhubung'
                            : 'Pilih Proyek →'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* AKSI CEPAT JIKA SUDAH TERHUBUNG PENUH */}
          {isConnectedAndReady && (
            <section className="pt-5">
              <div className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div className="text-xs">
                    <p className="font-bold text-emerald-950">
                      Koneksi Database Supabase Siap Dipakai
                    </p>
                    <p className="text-emerald-800">
                      Semua tabel, RLS, realtime, dan fungsi login admin terverifikasi aktif.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {connectSessionId && (
                    <button
                      type="button"
                      onClick={handleInstallSchema}
                      disabled={installingSchema}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-60 whitespace-nowrap"
                    >
                      <Sparkles className={`h-3.5 w-3.5 ${installingSchema ? 'animate-pulse' : ''}`} />
                      {installingSchema ? 'Memperbarui Skema...' : 'Perbarui Skema'}
                    </button>
                  )}
                  {statusInfo?.source === 'runtime' && (
                    <button
                      type="button"
                      onClick={() => void handleDisconnect()}
                      className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Putus
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onContinueToLogin}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
                  >
                    <span>{continueLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* OPSI MANUAL: URL & ANON KEY / ALAMAT SERVER ANDROID APK */}
          <section className="pt-4">
            <button
              type="button"
              onClick={() => setShowManualSection((prev) => !prev)}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <span className="flex items-center gap-2">
                <Wrench className="h-3.5 w-3.5 text-slate-500" />
                <span>Atau Sambungkan Manual (Project URL + Anon Key / Server APK)</span>
              </span>
              <Layers className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {showManualSection && (
              <form
                onSubmit={handleManualConnectSubmit}
                className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs"
              >
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Supabase Project URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={manualUrl}
                      onChange={(e) => setManualUrl(e.target.value)}
                      placeholder="https://xxxxxxxxxxxx.supabase.co"
                      className="min-h-[40px] flex-1 rounded-xl border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => void handlePasteToField(setManualUrl, 'Project URL')}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <ClipboardPaste className="h-3.5 w-3.5" />
                      Tempel
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Supabase Anon Key (Publik)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={manualAnonKey}
                      onChange={(e) => setManualAnonKey(e.target.value)}
                      placeholder="eyJhbGciOiJIUzI1NiIs..."
                      className="min-h-[40px] flex-1 rounded-xl border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => void handlePasteToField(setManualAnonKey, 'Anon Key')}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <ClipboardPaste className="h-3.5 w-3.5" />
                      Tempel
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1.5 font-semibold text-slate-700">
                    <Server className="h-3.5 w-3.5 text-slate-500" />
                    <span>Alamat Server Backend HTTPS (Opsional untuk Android APK)</span>
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Globe className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="url"
                        value={serverUrlInput}
                        onChange={(e) => setServerUrlInput(e.target.value)}
                        placeholder="https://server-anda.run.app"
                        className="min-h-[40px] w-full rounded-xl border border-slate-300 bg-white pl-8 pr-3 font-mono text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => void handlePasteToField(setServerUrlInput, 'Alamat Server')}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <ClipboardPaste className="h-3.5 w-3.5" />
                      Tempel
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="submit"
                    disabled={verifyingManual}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${verifyingManual ? 'animate-spin' : ''}`} />
                    {verifyingManual ? 'Menghubungkan...' : 'Simpan & Tes Koneksi Database'}
                  </button>

                  {statusInfo?.source === 'runtime' && (
                    <button
                      type="button"
                      onClick={() => void handleDisconnect()}
                      className="text-xs font-semibold text-red-700 hover:underline"
                    >
                      Reset Koneksi Manual
                    </button>
                  )}
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
