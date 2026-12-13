import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import type { CoinOrder } from './types';
import { formatIDR, formatWhatsAppDisplay } from './wa';

export type NotificationPermissionState = NotificationPermission | 'unsupported';

export interface NativeAndroidPopupCapabilities {
  available: boolean;
  notificationsEnabled: boolean;
  fullScreenIntentAllowed: boolean;
  overlayAllowed: boolean;
}

export interface OpenOrderPopupDetail {
  orderId?: string;
  orderCode?: string;
}

const ANDROID_ORDER_CHANNEL_ID = 'mahika_orders_urgent_v2';
let androidChannelReady = false;

interface AndroidBridgeWindow extends Window {
  AndroidBridge?: {
    onNewCoinOrder?: (payloadJson: string) => void;
    getPopupCapabilities?: () => string;
    requestOverlayPermission?: () => void;
    requestFullScreenIntentPermission?: () => void;
  };
  __pendingOrderPopupDetail?: OpenOrderPopupDetail | null;
}

function isNativeCapacitor(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function initAndroidNotificationChannel(): Promise<void> {
  if (!isNativeCapacitor() || Capacitor.getPlatform() !== 'android' || androidChannelReady) {
    return;
  }
  try {
    await LocalNotifications.createChannel({
      id: ANDROID_ORDER_CHANNEL_ID,
      name: 'Pop-Up Order Coin Masuk',
      description: 'Notifikasi pop-up prioritas tinggi saat ada order coin baru dari pelanggan',
      importance: 5,
      visibility: 1,
      vibration: true,
      lights: true,
      lightColor: '#dc2626',
    });
    androidChannelReady = true;
  } catch {
    // Abaikan jika perangkat tidak mendukung pembuatan channel
  }
}

export function getNativeAndroidPopupCapabilities(): NativeAndroidPopupCapabilities | null {
  if (typeof window === 'undefined' || !isNativeCapacitor()) return null;
  const win = window as AndroidBridgeWindow;
  const getter = win.AndroidBridge?.getPopupCapabilities;
  if (typeof getter !== 'function') return null;
  try {
    const raw = getter.call(win.AndroidBridge);
    const parsed = JSON.parse(raw) as Partial<NativeAndroidPopupCapabilities>;
    return {
      available: Boolean(parsed.available),
      notificationsEnabled: Boolean(parsed.notificationsEnabled),
      fullScreenIntentAllowed: Boolean(parsed.fullScreenIntentAllowed),
      overlayAllowed: Boolean(parsed.overlayAllowed),
    };
  } catch {
    return null;
  }
}

export function openAndroidFullScreenIntentSettings(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as AndroidBridgeWindow;
  if (typeof win.AndroidBridge?.requestFullScreenIntentPermission === 'function') {
    try {
      win.AndroidBridge.requestFullScreenIntentPermission();
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export function openAndroidOverlaySettings(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as AndroidBridgeWindow;
  if (typeof win.AndroidBridge?.requestOverlayPermission === 'function') {
    try {
      win.AndroidBridge.requestOverlayPermission();
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export function getNotificationPermissionState(): NotificationPermissionState {
  if (typeof window === 'undefined') return 'unsupported';
  if (isNativeCapacitor()) return 'default';
  if (typeof Notification === 'undefined') return 'unsupported';
  return Notification.permission;
}

export async function getNotificationPermissionStateAsync(): Promise<NotificationPermissionState> {
  if (typeof window === 'undefined') return 'unsupported';
  if (isNativeCapacitor()) {
    try {
      const status = await LocalNotifications.checkPermissions();
      if (status.display === 'granted') return 'granted';
      if (status.display === 'denied') return 'denied';
      return 'default';
    } catch {
      return 'default';
    }
  }
  return getNotificationPermissionState();
}

export async function requestOrderNotificationPermission(): Promise<NotificationPermissionState> {
  if (typeof window === 'undefined') return 'unsupported';
  if (isNativeCapacitor()) {
    try {
      await initAndroidNotificationChannel();
      const status = await LocalNotifications.requestPermissions();
      if (status.display === 'granted') return 'granted';
      if (status.display === 'denied') return 'denied';
      return 'default';
    } catch {
      return 'default';
    }
  }

  if (typeof Notification === 'undefined') {
    return 'unsupported';
  }
  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return Notification.permission || 'default';
  }
}

export function subscribeAndroidNotificationTap(onTap: (orderId?: string) => void): () => void {
  if (!isNativeCapacitor()) return () => {};
  let disposed = false;
  let handle: { remove: () => Promise<void> } | null = null;

  void LocalNotifications.addListener('localNotificationActionPerformed', (event) => {
    const extra = event.notification?.extra as { orderId?: string } | undefined;
    onTap(extra?.orderId);
  })
    .then((listener) => {
      if (disposed) {
        void listener.remove().catch(() => {});
      } else {
        handle = listener;
      }
    })
    .catch(() => {});

  return () => {
    disposed = true;
    if (handle) {
      void handle.remove().catch(() => {});
    }
  };
}

export function subscribeOpenOrderPopupRequest(
  onOpen: (detail: OpenOrderPopupDetail) => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  const win = window as AndroidBridgeWindow;

  if (win.__pendingOrderPopupDetail) {
    const pending = win.__pendingOrderPopupDetail;
    win.__pendingOrderPopupDetail = null;
    window.setTimeout(() => onOpen(pending), 0);
  }

  const handler = (evt: Event) => {
    const detail = (evt as CustomEvent<OpenOrderPopupDetail>).detail || {};
    win.__pendingOrderPopupDetail = null;
    onOpen(detail);
  };

  window.addEventListener('coinserver:open-order-popup', handler);
  return () => {
    window.removeEventListener('coinserver:open-order-popup', handler);
  };
}

export function playOrderAlertSound(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [
      { freq: 880, start: 0, duration: 0.14 },
      { freq: 1174.66, start: 0.15, duration: 0.15 },
      { freq: 1396.91, start: 0.31, duration: 0.22 },
      { freq: 1174.66, start: 0.62, duration: 0.14 },
      { freq: 1396.91, start: 0.77, duration: 0.26 },
    ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(0.24, now + n.start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.duration + 0.02);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1250);
  } catch {
    // Abaikan jika browser/WebView memblokir autoplay audio
  }
}

export function vibrateOrderAlert(): void {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
  try {
    navigator.vibrate([300, 120, 300, 120, 450]);
  } catch {
    // Abaikan pada perangkat tanpa dukungan getar
  }
}

function stableNotificationId(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  const positive = Math.abs(hash) % 2000000000;
  return positive > 0 ? positive : Math.floor(Date.now() % 2000000000);
}

export function dispatchApkAndBrowserOrderNotification(order: CoinOrder, totalPending: number): void {
  if (typeof window === 'undefined') return;

  const nominal = order.amount_idr > 0 ? formatIDR(order.amount_idr) : 'Nego via WA';
  const title = `Order Coin Masuk (${order.order_code})`;
  const body = `${order.package_name} · ${nominal} · Pelanggan ${formatWhatsAppDisplay(order.no_wa)}${
    totalPending > 1 ? ` (+${totalPending - 1} order pending lain)` : ''
  }`;

  const payload = {
    order_id: order.id,
    order_code: order.order_code,
    no_wa: order.no_wa,
    package_name: order.package_name,
    amount_idr: order.amount_idr,
    total_pending: totalPending,
    title,
    body,
  };

  // 1. Custom DOM Event untuk listener aplikasi / wrapper hybrid
  try {
    window.dispatchEvent(new CustomEvent('coinserver:new-order', { detail: payload }));
  } catch {
    // Abaikan
  }

  // 2. Android Native Bridge (Memaksa Heads-Up / Full-Screen Pop-Up + WakeLock + Overlay jika diizinkan)
  const win = window as AndroidBridgeWindow;
  let handledByNativeBridge = false;
  try {
    if (win.AndroidBridge && typeof win.AndroidBridge.onNewCoinOrder === 'function') {
      win.AndroidBridge.onNewCoinOrder(JSON.stringify(payload));
      handledByNativeBridge = true;
    }
  } catch {
    handledByNativeBridge = false;
  }

  // 3. Fallback Capacitor LocalNotifications jika bridge native tidak tersedia
  if (isNativeCapacitor()) {
    if (handledByNativeBridge) return;
    void (async () => {
      try {
        await initAndroidNotificationChannel();
        const perm = await LocalNotifications.checkPermissions();
        if (perm.display === 'prompt' || perm.display === 'prompt-with-rationale') {
          await LocalNotifications.requestPermissions();
        }
        await LocalNotifications.schedule({
          notifications: [
            {
              id: stableNotificationId(order.id || order.order_code),
              title,
              body,
              channelId: ANDROID_ORDER_CHANNEL_ID,
              schedule: { at: new Date(Date.now() + 120), allowWhileIdle: true },
              extra: { orderId: order.id, orderCode: order.order_code },
            },
          ],
        });
      } catch {
        // Abaikan jika izin notifikasi ditolak user
      }
    })();
    return;
  }

  // 4. Web / Android Chrome PWA Notification (ServiceWorker + Notification API dengan requireInteraction)
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') {
    return;
  }

  const showViaNotificationConstructor = () => {
    try {
      const notif = new Notification(title, {
        body,
        icon: '/pwa-192x192.png',
        badge: '/pwa-192x192.png',
        tag: `coin-order-${order.id}`,
        renotify: true,
        requireInteraction: true,
      } as NotificationOptions);
      notif.onclick = () => {
        try {
          window.focus();
          window.dispatchEvent(
            new CustomEvent('coinserver:open-order-popup', {
              detail: { orderId: order.id, orderCode: order.order_code },
            })
          );
          notif.close();
        } catch {
          // Abaikan
        }
      };
    } catch {
      // Beberapa WebView mewajibkan ServiceWorkerRegistration
    }
  };

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    void navigator.serviceWorker
      .getRegistration()
      .then((reg) => {
        if (reg && typeof reg.showNotification === 'function') {
          return reg.showNotification(title, {
            body,
            icon: '/pwa-192x192.png',
            badge: '/pwa-192x192.png',
            tag: `coin-order-${order.id}`,
            renotify: true,
            requireInteraction: true,
            vibrate: [300, 120, 300, 120, 450],
            data: payload,
          } as NotificationOptions);
        }
        showViaNotificationConstructor();
        return undefined;
      })
      .catch(() => {
        showViaNotificationConstructor();
      });
  } else {
    showViaNotificationConstructor();
  }
}
