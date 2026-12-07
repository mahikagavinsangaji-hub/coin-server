import { Eye, EyeOff, Lock, ShieldCheck, User } from 'lucide-react';
import React, { useState } from 'react';
import { adminLogin } from '../lib/api';
import type { AdminSession } from '../lib/types';

interface AdminLoginViewProps {
  onLoginSuccess: (session: AdminSession) => void;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
              alt="Logo Coin Server Mahika Tech"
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
        <p className="mt-1.5 text-xs font-medium text-slate-500">
          Coin Server Management Console
        </p>
      </div>

      {/* Kartu Form Login */}
      <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-blue-700 via-blue-600 to-red-600"
        />
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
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
