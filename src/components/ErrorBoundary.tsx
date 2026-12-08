import { RefreshCw } from 'lucide-react';
import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

function clearRuntimeCaches(includeSession: boolean): void {
  const localKeys = [
    'cs_dashboard_cache_v2',
    'cs_dashboard_cache_v3',
    'cs_packages_cache_v2',
    'cs_packages_cache_v3',
    'cs_active_route_v1',
    'cs_active_admin_tab_v1',
  ];
  if (includeSession) {
    localKeys.push('cs_admin_session_v1');
  }

  localKeys.forEach((key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      // Abaikan
    }
    try {
      sessionStorage.removeItem(key);
    } catch {
      // Abaikan
    }
  });
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Terjadi gangguan tampilan sementara.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
          <div className="max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm">
            <h1 className="text-lg font-bold text-slate-900">Aplikasi Mengalami Gangguan</h1>
            <p className="mt-2 text-xs text-slate-600">{this.state.message}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  clearRuntimeCaches(false);
                  window.location.reload();
                }}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Muat Ulang Aplikasi
              </button>
              <button
                type="button"
                onClick={() => {
                  clearRuntimeCaches(true);
                  window.location.reload();
                }}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Reset Sesi & Muat Ulang
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
