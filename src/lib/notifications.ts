import type { CoinOrder } from './types';
import { formatIDR, formatWhatsAppDisplay } from './wa';

export type NotificationPermissionState = NotificationPermission | 'unsupported';

export function getNotificationPermissionState(): NotificationPermissionState {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function requestOrderNotificationPermission(): Promise<NotificationPermissionState> {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return 'unsupported';
  }
  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return Notification.permission || 'default';
  }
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
  Capacitor?: {
    Plugins?: {
      LocalNotifications?: {
        schedule?: (opts: {
          notifications: Array<{
            id: number;
            title: string;
            body: string;
            smallIcon?: string;
          }>;
        }) => Promise<unknown>;
      };
    };
  };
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

  // 2. Android WebView JavaScriptInterface bridge (APK Native Wrapper)
  const win = window as AndroidBridgeWindow;
  try {
    if (win.AndroidBridge && typeof win.AndroidBridge.onNewCoinOrder === 'function') {
      win.AndroidBridge.onNewCoinOrder(JSON.stringify(payload));
    }
  } catch {
    // Abaikan
  }

  // 3. Capacitor LocalNotifications plugin (jika dibundel menjadi APK Capacitor)
  try {
    const localNotif = win.Capacitor?.Plugins?.LocalNotifications;
    if (localNotif && typeof localNotif.schedule === 'function') {
      localNotif
        .schedule({
          notifications: [
            {
              id: Math.floor(Date.now() % 2147483000),
              title,
              body,
            },
          ],
        })
        .catch(() => {});
    }
  } catch {
    // Abaikan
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
