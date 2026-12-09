import {
  BookOpen,
  Check,
  Copy,
  Database,
  Download,
  Lock,
  Smartphone,
  Workflow,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import schemaSqlRaw from '../../supabase/schema.sql?raw';
import { isSupabaseReady, subscribeSupabaseConfigChange } from '../lib/supabaseClient';

export const DocumentationView: React.FC = () => {
  const [copiedSql, setCopiedSql] = useState(false);
  const [supabaseConnected, setSupabaseConnected] = useState<boolean>(() => isSupabaseReady());

  useEffect(() => {
    return subscribeSupabaseConfigChange(() => setSupabaseConnected(isSupabaseReady()));
  }, []);

  const handleCopySql = () => {
    navigator.clipboard?.writeText(schemaSqlRaw).catch(() => {});
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  const handleDownloadSql = () => {
    const blob = new Blob([schemaSqlRaw], { type: 'text/sql;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'coin_server_supabase_schema.sql';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Dokumentasi Server, Skema Supabase & Kesiapan Web / APK
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Panduan operasional lengkap Admin Server, aturan bisnis coin anti-ambiguitas, serta konfigurasi build produksi Web dan Android APK.
            </p>
          </div>
          <div className="text-xs font-semibold text-slate-700">
            Mode Koneksi Aktif:{' '}
            <span className={supabaseConnected ? 'text-emerald-700' : 'text-blue-700'}>
              {supabaseConnected ? 'Supabase Production RPC' : 'Server Preview Lokal (Siap Migrasi Supabase)'}
            </span>
          </div>
        </div>
      </div>

      {/* 1. Panduan Konfigurasi Supabase & Skrip SQL */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Database className="h-5 w-5 text-blue-700" />
            <h2 className="text-base font-bold text-slate-900">
              1. Koneksi Supabase & Skrip SQL Lengkap
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopySql}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {copiedSql ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedSql ? 'Skrip SQL Tersalin' : 'Salin Skrip SQL'}
            </button>
            <button
              type="button"
              onClick={handleDownloadSql}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              <Download className="h-3.5 w-3.5" />
              Unduh schema.sql
            </button>
          </div>
        </div>

        <ol className="list-decimal space-y-2 pl-5 text-xs leading-relaxed text-slate-700">
          <li>
            Buat proyek baru di <strong>Supabase</strong>, lalu buka menu <strong>SQL Editor</strong> dan jalankan seluruh isi skrip <code className="font-mono text-blue-700">supabase/schema.sql</code>. Skrip ini membuat tabel konfigurasi kecil terpisah (<code className="font-mono">server_settings</code>, <code className="font-mono">admin_credentials</code>, <code className="font-mono">coin_packages</code>), tabel bertumbuh besar ber-index (<code className="font-mono">clients</code>, <code className="font-mono">coin_orders</code>, <code className="font-mono">coin_logs</code>), RLS ketat, serta fungsi RPC atomik berbasis <code className="font-mono">Asia/Jakarta</code>.
          </li>
          <li>
            Buka <strong>Project Settings → API</strong> di Supabase, salin <strong>Project URL</strong> dan <strong>anon public key</strong> (JANGAN pernah menaruh <code className="font-mono">service_role</code> key di aplikasi client atau APK!).
          </li>
          <li>
            Atur environment variable di file <code className="font-mono">.env</code> / Secrets: <code className="font-mono">VITE_SUPABASE_URL</code>, <code className="font-mono">VITE_SUPABASE_ANON_KEY</code>, dan <code className="font-mono">VITE_APP_SIGNATURE</code> (samakan dengan kolom <code className="font-mono">client_app_signature</code> di tabel <code className="font-mono">server_settings</code>).
          </li>
        </ol>

        <pre className="max-h-72 overflow-auto rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100">
          {schemaSqlRaw}
        </pre>
      </section>

      {/* 2. Operasional Server & Aturan Bisnis Anti-Ambiguitas */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Lock className="h-5 w-5 text-red-600" />
            <h2 className="text-base font-bold text-slate-900">
              2. Keamanan Admin, Kill-Switch & Integritas
            </h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-700">
            <li>
              <strong>Kredensial Aman & Hashing:</strong> Kredensial admin disimpan di database dalam bentuk hash (<code className="font-mono">pgcrypto bcrypt</code> di Supabase / <code className="font-mono">scrypt</code> di server lokal) dan tidak pernah ditampilkan sebagai petunjuk di halaman Login Admin. Ubah username/password melalui menu <strong>Pengaturan Server</strong> setelah memverifikasi password lama.
            </li>
            <li>
              <strong>Autentikasi Admin Langsung:</strong> Login admin memverifikasi kecocokan username dan password ter-hash tanpa pemblokiran percobaan gagal berulang maupun penguncian token sesi (<code className="font-mono">approve_order</code>, <code className="font-mono">reject_order</code>, <code className="font-mono">expire_stale_orders</code>, <code className="font-mono">update_settings</code>, <code className="font-mono">manage_packages</code>, <code className="font-mono">update_admin_credentials</code>, <code className="font-mono">toggle_kill_switch</code>, <code className="font-mono">set_client_access</code>).
            </li>
            <li>
              <strong>Kill-Switch Global & Blokir Client:</strong> Aktifkan <code className="font-mono">maintenance_mode</code> untuk membebaskan transaksi & ekspor client (0 coin, tanpa mengganggu operasional client selama perbaikan), aktifkan <code className="font-mono">block_unauthorized_client</code> untuk menolak build APK/Web dengan signature tidak cocok, atau blokir client tertentu per nomor WA melalui menu <strong>Koneksi Client</strong> maupun <strong>Pelanggan</strong>. Setiap pembaruan paket & pembayaran di Admin otomatis tersinkronisasi ke Client dan tersimpan di snapshot cloud Client.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Workflow className="h-5 w-5 text-blue-700" />
            <h2 className="text-base font-bold text-slate-900">
              3. Alur Coin, Koneksi Client & Order Otomatis WA
            </h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-700">
            <li>
              <strong>Modul Penghubung Server ↔ Client:</strong> Buka menu <strong>Koneksi Client</strong> untuk melihat Kode Server (<code className="font-mono">server_code</code>), menyalin konfigurasi koneksi publik (<code className="font-mono">.env</code> / URL Supabase + Anon Key), serta mengunduh modul SDK siap pakai <code className="font-mono">src/lib/clientConnector.ts</code> untuk aplikasi Web/APK eksternal.
            </li>
            <li>
              <strong>Format HP 08 & QR Code Per Paket:</strong> Seluruh nomor WA pelanggan dinormalisasi ke format <code className="font-mono">08xxxxxxxxxx</code> (otomatis dikonversi ke <code className="font-mono">628...</code> saat membuka tautan <code className="font-mono">wa.me</code>). Admin dapat mengunggah QR Code khusus untuk setiap paket sesuai nominal harganya masing-masing.
            </li>
            <li>
              <strong>Menu Manajemen Pelanggan:</strong> Admin dapat mencari pelanggan, memberi nama & catatan CRM, menyesuaikan saldo coin (Free/Reguler/Cadangan) dengan log audit, mengaktifkan/mencabut Unlimited, mengekspor CSV, serta memblokir akses pelanggan tertentu.
            </li>
            <li>
              <strong>Prioritas Pemotongan:</strong> 1 Transaksi = 1 Coin, 1 Ekspor = 50 Coin. Selama <code className="font-mono">unlimited_until &gt; now()</code>, saldo tidak dipotong. Saat normal, pemotongan berurutan: <strong>Coin Free</strong> (reset bulanan) → <strong>Coin Reguler</strong> (tidak hangus) → <strong>Coin Cadangan</strong> (reset tiap 3 bulan).
            </li>
            <li>
              <strong>Pelunasan Coin Cadangan:</strong> Pemakaian Coin Cadangan dicatat pada <code className="font-mono">cadangan_terpakai</code>. Saat client mendapat Coin Reguler baru, sistem otomatis melunasi hutang cadangan terlebih dahulu (<code className="font-mono">min(cadangan_terpakai, coin_reguler)</code>) dan mencatatnya di <code className="font-mono">coin_logs</code>.
            </li>
            <li>
              <strong>Aturan Per 3 Coin & Stop Hari Berikutnya:</strong> Setiap 3 coin yang dipakai menambah <code className="font-mono">+1 unit alokasi server</code> (<code className="font-mono">server_purchase_units</code>). Jika saldo habis, <code className="font-mono">stop_next_day</code> aktif dan transaksi baru diblokir mulai hari berikutnya (WIB) hingga saldo terisi.
            </li>
            <li>
              <strong>Pencegahan Klik Ganda & Order Gantung:</strong> Approval memakai row lock atomik <code className="font-mono">WHERE status = 'PENDING' FOR UPDATE</code> dan order pending kedaluwarsa otomatis setelah 24 jam (<code className="font-mono">EXPIRED</code>).
            </li>
          </ul>
        </div>
      </section>

      {/* 3. Panduan Kesiapan Web & Build APK Android */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Smartphone className="h-5 w-5 text-blue-700" />
          <h2 className="text-base font-bold text-slate-900">
            4. Panduan Build Produksi Web & APK Android
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-700">
            <h3 className="flex items-center gap-1.5 font-bold text-slate-900">
              <BookOpen className="h-4 w-4 text-blue-700" />
              Build Web & Obfuscation Produksi
            </h3>
            <p>
              Konfigurasi <code className="font-mono">vite.config.ts</code> sudah menonaktifkan <code className="font-mono">sourcemap</code>, membuang <code className="font-mono">console/debugger</code>, serta mengacak nama berkas chunk (<code className="font-mono">assets/[hash].js</code>) saat menjalankan:
            </p>
            <pre className="rounded-lg bg-slate-900 p-3 font-mono text-[11px] text-slate-100">
              npm run build
            </pre>
            <p>
              Untuk hemat egress: Client hanya memanggil RPC saat halaman dibuka, tombol segarkan ditekan, atau transaksi dijalankan. Paket coin di-cache lokal dengan TTL 5 menit, dan QR Code dikompresi maksimal 300 KB.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-700">
            <h3 className="flex items-center gap-1.5 font-bold text-slate-900">
              <Smartphone className="h-4 w-4 text-red-600" />
              Konversi ke Android APK (Capacitor / WebView)
            </h3>
            <ol className="list-decimal space-y-1.5 pl-4">
              <li>
                Siapkan <code className="font-mono">.env.production</code> berisi <code className="font-mono">VITE_SUPABASE_URL</code> dan <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> lalu jalankan <code className="font-mono">npm run build</code> agar folder <code className="font-mono">dist/</code> terhubung langsung ke Supabase.
              </li>
              <li>
                Bungkus <code className="font-mono">dist/</code> menggunakan Capacitor (<code className="font-mono">npx cap init &amp;&amp; npx cap add android &amp;&amp; npx cap sync</code>) dan build APK di Android Studio.
              </li>
              <li>
                <strong>Tautan WhatsApp & QR:</strong> Tombol WhatsApp memakai <code className="font-mono">https://wa.me/...</code> dengan <code className="font-mono">target="_blank"</code> agar Android Intent otomatis membuka aplikasi WhatsApp tanpa memicu layar blank.
              </li>
              <li>
                <strong>Notifikasi & Pop-Up Order Masuk APK:</strong> Panel Admin otomatis menampilkan pop-up order masuk disertai nada peringatan, getar perangkat, API <code className="font-mono">Notification</code>, serta hook native <code className="font-mono">window.AndroidBridge.onNewCoinOrder(json)</code>, event DOM <code className="font-mono">coinserver:new-order</code>, dan <code className="font-mono">Capacitor.Plugins.LocalNotifications</code> untuk notifikasi tray Android APK.
              </li>
              <li>
                <strong>Ikon Aplikasi Android &amp; WebAPK:</strong> Ikon resmi <strong>Mahika Tech</strong> sudah tersedia dalam format PNG (<code className="font-mono">pwa-192x192.png</code>, <code className="font-mono">pwa-512x512.png</code>, <code className="font-mono">pwa-maskable-512x512.png</code>, <code className="font-mono">apple-touch-icon.png</code>) dan terpasang di Web App Manifest untuk instalasi langsung di Android maupun dibundel ke Capacitor APK.
              </li>
              <li>
                <strong>Penanganan Offline APK:</strong> Aplikasi dilengkapi ErrorBoundary, pendeteksi status jaringan (<code className="font-mono">online/offline</code>), serta try/catch pada penyimpanan lokal sehingga tidak akan <em>force close</em> saat sinyal terputus.
              </li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
};
