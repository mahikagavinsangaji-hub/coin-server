import {
  Ban,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  KeyRound,
  Link2,
  Mail,
  Power,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import connectorCodeRaw from '../lib/clientConnector.ts?raw';
import { adminResetClientEmail, adminSetClientAccess, adminToggleKillSwitch } from '../lib/api';
import {
  getActiveSupabaseAnonKey,
  getActiveSupabaseUrl,
  subscribeSupabaseConfigChange,
} from '../lib/supabaseClient';
import type { AdminClientRow, ServerSettings } from '../lib/types';
import { formatJakartaDateTime, formatWhatsAppDisplay } from '../lib/wa';

interface AdminConnectionsViewProps {
  token: string;
  settings: ServerSettings;
  clients: AdminClientRow[];
  onRefresh: () => Promise<void>;
  onAuthError: (err: unknown) => void;
}

export const AdminConnectionsView: React.FC<AdminConnectionsViewProps> = ({
  token,
  settings,
  clients,
  onRefresh,
  onAuthError,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [supabaseUrl, setSupabaseUrl] = useState<string>(() => getActiveSupabaseUrl());
  const [supabaseAnonKey, setSupabaseAnonKey] = useState<string>(() => getActiveSupabaseAnonKey());

  useEffect(() => {
    const sync = () => {
      setSupabaseUrl(getActiveSupabaseUrl());
      setSupabaseAnonKey(getActiveSupabaseAnonKey());
    };
    sync();
    return subscribeSupabaseConfigChange(sync);
  }, []);

  const safeClients = Array.isArray(clients) ? clients : [];
  const safeSettings: ServerSettings = settings || {
    server_code: 'SRV-CSH-2026-MAIN',
    admin_wa: '081234567890',
    bank_name: 'BCA',
    bank_account_no: '-',
    bank_account_name: 'Mahika Tech',
    qr_code_url: '',
    default_free_coins: 300,
    default_cadangan_coins: 100,
    maintenance_mode: false,
    block_unauthorized_client: false,
    client_app_signature: 'CS-WEB-APK-2026-SIG',
  };

  const maskedAnon =
    supabaseAnonKey.length > 16
      ? `${supabaseAnonKey.slice(0, 12)}...${supabaseAnonKey.slice(-6)}`
      : '(Belum dihubungkan ke Supabase)';

  const serverStatusLabel = safeSettings.maintenance_mode
    ? 'Maintenance (Transaksi Client Dibebaskan 0 Coin)'
    : safeSettings.block_unauthorized_client
    ? 'Blokir Darurat (Validasi Signature Ketat)'
    : 'Aktif (Operasional Normal)';

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadConnector = () => {
    const blob = new Blob([connectorCodeRaw], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'clientConnector.ts';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleQuickKillSwitch = async (maintenance: boolean, blockUnauth: boolean) => {
    if (busyAction) return;
    setBusyAction('killswitch');
    setFeedback(null);
    try {
      await adminToggleKillSwitch(token, maintenance, blockUnauth);
      setFeedback({ type: 'success', text: 'Status kontrol server berhasil diperbarui.' });
      await onRefresh();
    } catch (err) {
      onAuthError(err);
    } finally {
      setBusyAction(null);
    }
  };

  const handleToggleClientAccess = async (c: AdminClientRow) => {
    if (busyAction) return;
    setBusyAction(c.no_wa);
    setFeedback(null);
    try {
      await adminSetClientAccess(
        token,
        c.no_wa,
        !c.is_blocked,
        !c.is_blocked ? 'Diblokir dari menu Koneksi Client' : ''
      );
      setFeedback({
        type: 'success',
        text: `Akses client ${formatWhatsAppDisplay(c.no_wa)} ${
          !c.is_blocked ? 'diblokir' : 'diaktifkan'
        }.`,
      });
      await onRefresh();
    } catch (err) {
      onAuthError(err);
    } finally {
      setBusyAction(null);
    }
  };

  const handleResetClientEmail = async (c: AdminClientRow) => {
    if (busyAction) return;
    setBusyAction(`reset:${c.no_wa}`);
    setFeedback(null);
    try {
      await adminResetClientEmail(token, c.no_wa);
      setFeedback({
        type: 'success',
        text: `Ikatan email untuk ${formatWhatsAppDisplay(c.no_wa)} berhasil direset. Pelanggan dapat menautkan email baru.`,
      });
      await onRefresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal mereset email client.';
      if (msg.includes('UNAUTHORIZED_ADMIN_SESSION')) {
        onAuthError(err);
      } else {
        setFeedback({ type: 'error', text: msg });
      }
    } finally {
      setBusyAction(null);
    }
  };

  const envTemplate = `VITE_SUPABASE_URL="${supabaseUrl || 'https://PROJECT_ID.supabase.co'}"
VITE_SUPABASE_ANON_KEY="${supabaseAnonKey || 'MASUKKAN_ANON_KEY_PUBLIK_SUPABASE'}"
VITE_SERVER_CODE="${safeSettings.server_code || 'SRV-CSH-2026-MAIN'}"
VITE_APP_SIGNATURE="${safeSettings.client_app_signature}"`;

  const usageSnippet = `import { CoinServerConnector } from './lib/clientConnector';

const coinClient = new CoinServerConnector({
  serverCode: import.meta.env.VITE_SERVER_CODE,
  clientAccessKey: import.meta.env.VITE_APP_SIGNATURE,
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
});

// 1. Cek status server & saldo (1 Email = 1 No HP, Bebas Device)
const status = await coinClient.getStatus('081122334455', 'kasir@toko.id');

// 2. Potong 1 Coin saat transaksi atau 50 Coin saat ekspor
await coinClient.consumeTransaction('081122334455', 'TRX-001', 'kasir@toko.id');
await coinClient.consumeExport('081122334455', 'EXP-001', 'kasir@toko.id');`;

  return (
    <div className="space-y-6">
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

      {/* Identitas Server & Status Operasional */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
                <Link2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">Identitas & Status Server</h2>
                <p className="text-xs text-slate-500">Kredensial penghubung proyek Client ke Server</p>
              </div>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                safeSettings.maintenance_mode
                  ? 'text-red-700'
                  : safeSettings.block_unauthorized_client
                  ? 'text-amber-700'
                  : 'text-emerald-700'
              }`}
            >
              {safeSettings.maintenance_mode ? (
                <ShieldAlert className="h-4 w-4" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
              {safeSettings.maintenance_mode ? 'Maintenance (Bebas Coin)' : safeSettings.block_unauthorized_client ? 'Blokir Darurat' : 'Aktif'}
            </span>
          </div>

          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-slate-500">Server ID / Kode Server</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-slate-900">
                  {safeSettings.server_code || 'SRV-CSH-2026-MAIN'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('srv', safeSettings.server_code || 'SRV-CSH-2026-MAIN')}
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
              >
                {copiedKey === 'srv' ? <Check className="h-3 w-3 text-emerald-700" /> : <Copy className="h-3 w-3" />}
                Salin
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
              <div>
                <p className="text-slate-500">Client Access Key (Signature Integritas)</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-blue-700">
                  {safeSettings.client_app_signature}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('sig', safeSettings.client_app_signature)}
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
              >
                {copiedKey === 'sig' ? <Check className="h-3 w-3 text-emerald-700" /> : <Copy className="h-3 w-3" />}
                Salin
              </button>
            </div>

            <div className="border-t border-slate-200 pt-2.5">
              <p className="text-slate-500">Supabase Project URL</p>
              <p className="mt-0.5 truncate font-mono text-xs font-semibold text-slate-800">
                {supabaseUrl || 'Belum diisi di .env (Saat ini mode Preview Server Lokal)'}
              </p>
            </div>

            <div className="border-t border-slate-200 pt-2.5">
              <p className="text-slate-500">Supabase Anon Key (Publik)</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-slate-800">{maskedAnon}</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-800">
              Kontrol Cepat Status Server ({serverStatusLabel})
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button
                type="button"
                disabled={Boolean(busyAction)}
                onClick={() => handleQuickKillSwitch(false, false)}
                className={`min-h-[40px] rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                  !safeSettings.maintenance_mode && !safeSettings.block_unauthorized_client
                    ? 'bg-emerald-700 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Status: Aktif
              </button>
              <button
                type="button"
                disabled={Boolean(busyAction)}
                onClick={() => handleQuickKillSwitch(false, true)}
                className={`min-h-[40px] rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                  !safeSettings.maintenance_mode && safeSettings.block_unauthorized_client
                    ? 'bg-amber-700 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Cek Signature Ketat
              </button>
              <button
                type="button"
                disabled={Boolean(busyAction)}
                onClick={() => handleQuickKillSwitch(!safeSettings.maintenance_mode, safeSettings.block_unauthorized_client)}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                  safeSettings.maintenance_mode
                    ? 'bg-blue-700 text-white'
                    : 'border border-blue-300 bg-white text-blue-700 hover:bg-blue-50'
                }`}
              >
                <Power className="h-3.5 w-3.5" />
                {safeSettings.maintenance_mode ? 'Maintenance: Aktif (0 Coin)' : 'Mode Maintenance (Bebas Coin)'}
              </button>
            </div>
          </div>
        </div>

        {/* Template .env & Cara Pasang di Proyek Client */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">Konfigurasi .env Proyek Client</h2>
                <p className="text-xs text-slate-500">Salin ke proyek Client Web / Android APK terpisah</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('env', envTemplate)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
            >
              {copiedKey === 'env' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              Salin .env Client
            </button>
          </div>

          <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100">
            {envTemplate}
          </pre>

          <div className="flex items-center justify-between gap-2 pt-1">
            <h3 className="text-xs font-bold text-slate-900">Contoh Pemanggilan di Kode Client</h3>
            <button
              type="button"
              onClick={() => handleCopy('snippet', usageSnippet)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
            >
              {copiedKey === 'snippet' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              Salin Contoh
            </button>
          </div>

          <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100">
            {usageSnippet}
          </pre>
        </div>
      </div>

      {/* Daftar Client Terhubung & Kontrol Aktif/Blokir */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-4">
          <h2 className="text-base font-bold text-slate-900">
            Daftar Client Terhubung & Kontrol Akses
          </h2>
          <p className="text-xs text-slate-500">
            Aktifkan atau blokir akses per nomor HP/WA client secara instan. Client yang diblokir tidak dapat melakukan transaksi maupun order.
          </p>
        </div>

        {safeClients.length === 0 ? (
          <p className="py-8 text-center text-xs text-slate-500">Belum ada client terhubung.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Client (08...) & Nama</th>
                  <th className="py-2.5 px-3 text-right font-semibold">Total Saldo</th>
                  <th className="py-2.5 px-3 text-right font-semibold">Unit Server (3 Coin)</th>
                  <th className="py-2.5 px-3 font-semibold">Email (Bebas Device)</th>
                  <th className="py-2.5 px-3 font-semibold">Sinkronisasi Terakhir</th>
                  <th className="py-2.5 px-3 font-semibold">Status Akses</th>
                  <th className="py-2.5 pl-3 text-right font-semibold">Kontrol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {safeClients.map((c) => {
                  const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
                  return (
                    <tr key={c.no_wa} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-4">
                        <span className="font-mono font-bold text-slate-900">
                          {formatWhatsAppDisplay(c.no_wa)}
                        </span>
                        {c.customer_name && (
                          <span className="ml-2 text-slate-500">· {c.customer_name}</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold">
                        {total} Coin
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-blue-700">
                        {c.server_purchase_units} Unit
                      </td>
                      <td className="py-3 px-3">
                        {c.client_email ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-slate-700">
                            <Mail className="h-3 w-3 text-blue-700" />
                            {c.client_email}
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-400">Belum tertaut email</span>
                        )}
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-500">
                        {formatJakartaDateTime(c.updated_at)}
                      </td>
                      <td className="py-3 px-3">
                        {c.is_blocked ? (
                          <span className="font-semibold text-red-700">Diblokir</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Aktif
                          </span>
                        )}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          {c.client_email && (
                            <button
                              type="button"
                              disabled={busyAction === `reset:${c.no_wa}`}
                              onClick={() => handleResetClientEmail(c)}
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50 whitespace-nowrap disabled:opacity-50"
                            >
                              <RotateCcw className="h-3 w-3" />
                              Reset Email
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={busyAction === c.no_wa}
                            onClick={() => handleToggleClientAccess(c)}
                            className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                              c.is_blocked
                                ? 'bg-slate-900 text-white hover:bg-slate-800'
                                : 'border border-red-200 text-red-700 hover:bg-red-50'
                            }`}
                          >
                            <Ban className="h-3 w-3" />
                            {c.is_blocked ? 'Aktifkan Akses' : 'Blokir Akses'}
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
      </div>

      {/* Kode Modul Penghubung Lengkap (clientConnector.ts) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-blue-700" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Kode Modul Penghubung Server ↔ Client (src/lib/clientConnector.ts)
              </h2>
              <p className="text-xs text-slate-500">
                Salin atau unduh modul TypeScript ini untuk langsung dipasang pada proyek aplikasi Client Anda.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy('connector', connectorCodeRaw)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {copiedKey === 'connector' ? (
                <Check className="h-3.5 w-3.5 text-emerald-700" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              Salin Kode Modul
            </button>
            <button
              type="button"
              onClick={handleDownloadConnector}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              <Download className="h-3.5 w-3.5" />
              Unduh clientConnector.ts
            </button>
          </div>
        </div>

        <pre className="max-h-80 overflow-auto rounded-xl bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100">
          {connectorCodeRaw}
        </pre>
      </div>
    </div>
  );
};
