import { Capacitor } from '@capacitor/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
const envApiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

const CUSTOM_SERVER_URL_KEY = 'cs_custom_server_url_v1';

export const APP_SIGNATURE = (import.meta.env.VITE_APP_SIGNATURE || 'CS-WEB-APK-2026-SIG').trim();

export const isSupabaseConfigured = Boolean(
  rawSupabaseUrl &&
    supabaseAnonKey &&
    rawSupabaseUrl.startsWith('https://') &&
    supabaseAnonKey.length > 20
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(rawSupabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    })
  : null;

export function isCapacitorNative(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (Capacitor.isNativePlatform()) return true;
  } catch {
    // Abaikan jika plugin core belum siap
  }
  const proto = window.location?.protocol || '';
  return proto === 'capacitor:' || proto === 'ionic:' || proto === 'file:';
}

export function normalizeServerUrl(raw: string): string | null {
  const trimmed = (raw || '').trim().replace(/\/+$/, '');
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const isHttps = parsed.protocol === 'https:';
    const isLocalHttp =
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' ||
        parsed.hostname === '127.0.0.1' ||
        parsed.hostname === '10.0.2.2' ||
        parsed.hostname.startsWith('192.168.') ||
        parsed.hostname.startsWith('10.'));
    if (!isHttps && !isLocalHttp) return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

export function getCustomServerUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    const saved = localStorage.getItem(CUSTOM_SERVER_URL_KEY) || '';
    return normalizeServerUrl(saved) || '';
  } catch {
    return '';
  }
}

export function setCustomServerUrl(url: string): string | null {
  if (typeof window === 'undefined') return null;
  const cleaned = url.trim();
  if (!cleaned) {
    try {
      localStorage.removeItem(CUSTOM_SERVER_URL_KEY);
    } catch {
      // Abaikan
    }
    return '';
  }
  const normalized = normalizeServerUrl(cleaned);
  if (!normalized) return null;
  try {
    localStorage.setItem(CUSTOM_SERVER_URL_KEY, normalized);
  } catch {
    // Abaikan
  }
  return normalized;
}

export function getApiBaseUrl(): string {
  const custom = getCustomServerUrl();
  if (custom) return custom;
  const envNorm = normalizeServerUrl(envApiBaseUrl);
  return envNorm || '';
}

export function resolveApiUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const base = getApiBaseUrl();
  return base ? `${base}${cleanPath}` : cleanPath;
}

export function hasReachableBackend(): boolean {
  if (isSupabaseConfigured) return true;
  if (!isCapacitorNative()) return true;
  return Boolean(getApiBaseUrl());
}

