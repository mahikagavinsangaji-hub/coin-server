import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import type { CoinOrder } from './types';
import { formatIDR, formatWhatsAppDisplay } from './wa';

export type NotificationPermissionState = NotificationPermission | 'unsupported';

const ANDROID_ORDER_CHANNEL_ID = 'mahika_orders_v1';
let androidChannelReady = false;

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
      name: 'Order Coin Masuk',
      description: 'Notifikasi realtime saat ada order pembelian coin baru dari pelanggan',
      importance: 5,
      visibility: 1,
      vibration: true,
      lights: true,
      lightColor: '#1d4ed8',
    });
    androidChannelReady = true;
  } catch {
    // Abaikan jika perangkat tidak mendukung pembuatan channel
  }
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
      { freq: 1174.66, start: 0.14, duration: 0.22 },
    ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(0.16, now + n.start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.duration + 0.02);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 600);
  } catch {
    // Abaikan jika browser/WebView memblokir autoplay audio
  }
}

export function vibrateOrderAlert(): void {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
  try {
    navigator.vibrate([180, 90, 220]);
  } catch {
    // Abaikan pada perangkat tanpa dukungan getar
  }
}

interface AndroidBridgeWindow extends Window {
  AndroidBridge?: {
    onNewCoinOrder?: (payloadJson: string) => void;
  };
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

  // 2. Android WebView JavaScriptInterface bridge (APK Native Wrapper opsional)
  const win = window as AndroidBridgeWindow;
  try {
    if (win.AndroidBridge && typeof win.AndroidBridge.onNewCoinOrder === 'function') {
      win.AndroidBridge.onNewCoinOrder(JSON.stringify(payload));
    }
  } catch {
    // Abaikan
  }

  // 3. Capacitor LocalNotifications plugin resmi (Notifikasi Android Native Tray & Heads-up)
  if (isNativeCapacitor()) {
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

  // 4. Web / Android Chrome Notification API
  try {
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      const notif = new Notification(title, {
        body,
        tag: `coin-order-${order.id}`,
        renotify: true,
      } as NotificationOptions);
      notif.onclick = () => {
        try {
          window.focus();
          notif.close();
        } catch {
          // Abaikan
        }
      };
    }
  } catch {
    // Beberapa WebView mewajibkan ServiceWorkerRegistration; aman diabaikan karena pop-up in-app tetap tampil
  }
}
