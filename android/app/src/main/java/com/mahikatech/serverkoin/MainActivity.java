package com.mahikatech.serverkoin;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.provider.Settings;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    private static final String URGENT_ORDER_CHANNEL_ID = "mahika_orders_urgent_v2";
    private static final String EXTRA_OPEN_ORDER_POPUP = "open_order_popup";
    private static final String EXTRA_ORDER_ID = "order_id";
    private static final String EXTRA_ORDER_CODE = "order_code";

    private volatile boolean isAppInForeground = false;

    @SuppressLint("JavascriptInterface")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        configureLockScreenBehavior();
        configureSystemBars();
        ensureUrgentOrderChannel();

        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            webView.addJavascriptInterface(new OrderAlertBridge(), "AndroidBridge");
        }

        handleOrderPopupIntent(getIntent());
    }

    @Override
    public void onResume() {
        super.onResume();
        isAppInForeground = true;
    }

    @Override
    public void onPause() {
        isAppInForeground = false;
        super.onPause();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleOrderPopupIntent(intent);
    }

    private void configureLockScreenBehavior() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        } else {
            Window window = getWindow();
            if (window != null) {
                @SuppressWarnings("deprecation")
                int flags = WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                    | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON;
                window.addFlags(flags);
            }
        }
    }

    private void configureSystemBars() {
        Window window = getWindow();
        if (window == null) {
            return;
        }

        // Batasi layar aplikasi tepat di bawah panel notifikasi (tidak fullscreen / tidak menembus status bar)
        WindowCompat.setDecorFitsSystemWindows(window, true);
        window.clearFlags(
            WindowManager.LayoutParams.FLAG_FULLSCREEN |
            WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS
        );
        window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);

        View decorView = window.getDecorView();
        decorView.setBackgroundColor(Color.WHITE);

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.VANILLA_ICE_CREAM) {
            window.setStatusBarColor(Color.WHITE);
            window.setNavigationBarColor(Color.WHITE);
        }

        WindowInsetsControllerCompat insetsController =
            WindowCompat.getInsetsController(window, decorView);
        if (insetsController != null) {
            insetsController.setAppearanceLightStatusBars(true);
            insetsController.setAppearanceLightNavigationBars(true);
        }

        View contentView = findViewById(android.R.id.content);
        if (contentView != null) {
            contentView.setBackgroundColor(Color.WHITE);
            ViewCompat.setOnApplyWindowInsetsListener(contentView, (view, windowInsets) -> {
                Insets sysBars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars() |
                    WindowInsetsCompat.Type.displayCutout()
                );
                Insets imeInsets = windowInsets.getInsets(WindowInsetsCompat.Type.ime());
                int bottomInset = Math.max(sysBars.bottom, imeInsets.bottom);
                view.setPadding(sysBars.left, sysBars.top, sysBars.right, bottomInset);
                return WindowInsetsCompat.CONSUMED;
            });
            ViewCompat.requestApplyInsets(contentView);
        }
    }

    private void ensureUrgentOrderChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            return;
        }
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) {
            return;
        }

        NotificationChannel existing = nm.getNotificationChannel(URGENT_ORDER_CHANNEL_ID);
        if (existing != null && existing.getImportance() >= NotificationManager.IMPORTANCE_HIGH) {
            return;
        }

        Uri soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
        AudioAttributes audioAttributes = new AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
            .build();

        NotificationChannel channel = new NotificationChannel(
            URGENT_ORDER_CHANNEL_ID,
            "Pop-Up Order Coin Masuk",
            NotificationManager.IMPORTANCE_HIGH
        );
        channel.setDescription("Memaksa tampil notifikasi pop-up dan suara saat ada order coin baru");
        channel.enableLights(true);
        channel.setLightColor(Color.RED);
        channel.enableVibration(true);
        channel.setVibrationPattern(new long[]{0, 350, 150, 350, 150, 500});
        channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        channel.setBypassDnd(true);
        channel.setSound(soundUri, audioAttributes);
        nm.createNotificationChannel(channel);
    }

    private void handleOrderPopupIntent(Intent intent) {
        if (intent == null || !intent.getBooleanExtra(EXTRA_OPEN_ORDER_POPUP, false)) {
            return;
        }
        String orderId = intent.getStringExtra(EXTRA_ORDER_ID);
        String orderCode = intent.getStringExtra(EXTRA_ORDER_CODE);
        intent.removeExtra(EXTRA_OPEN_ORDER_POPUP);

        dispatchOpenPopupToWebView(orderId != null ? orderId : "", orderCode != null ? orderCode : "");
    }

    private void dispatchOpenPopupToWebView(String orderId, String orderCode) {
        if (getBridge() == null || getBridge().getWebView() == null) {
            return;
        }
        final String safeId = JSONObject.quote(orderId);
        final String safeCode = JSONObject.quote(orderCode);
        final String js = "(function(){"
            + "var d={orderId:" + safeId + ",orderCode:" + safeCode + "};"
            + "window.__pendingOrderPopupDetail=d;"
            + "window.dispatchEvent(new CustomEvent('coinserver:open-order-popup',{detail:d}));"
            + "})();";

        WebView webView = getBridge().getWebView();
        webView.post(() -> webView.evaluateJavascript(js, null));
    }

    private boolean hasPostNotificationsPermission() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
            return true;
        }
        return ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
            == PackageManager.PERMISSION_GRANTED;
    }

    private boolean canDrawOverlaysInternal() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
            return true;
        }
        return Settings.canDrawOverlays(this);
    }

    private boolean canUseFullScreenIntentInternal() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            return true;
        }
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        return nm != null && nm.canUseFullScreenIntent();
    }

    @SuppressWarnings("deprecation")
    private void wakeScreenBriefly() {
        try {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            if (pm == null) {
                return;
            }
            PowerManager.WakeLock wl = pm.newWakeLock(
                PowerManager.SCREEN_BRIGHT_WAKE_LOCK
                    | PowerManager.ACQUIRE_CAUSES_WAKEUP
                    | PowerManager.ON_AFTER_RELEASE,
                "mahikatech:OrderAlertWakeLock"
            );
            wl.acquire(5000L);
        } catch (Exception ignored) {
            // Abaikan jika perangkat membatasi wake lock
        }
    }

    private final class OrderAlertBridge {
        @JavascriptInterface
        public void onNewCoinOrder(String payloadJson) {
            try {
                JSONObject json = new JSONObject(payloadJson != null ? payloadJson : "{}");
                String orderId = json.optString("order_id", "");
                String orderCode = json.optString("order_code", "");
                String title = json.optString("title", "Order Coin Masuk");
                String body = json.optString("body", "Ada order pembelian coin baru menunggu persetujuan.");

                ensureUrgentOrderChannel();
                wakeScreenBriefly();

                Intent popupIntent = new Intent(MainActivity.this, MainActivity.class);
                popupIntent.setAction(Intent.ACTION_MAIN);
                popupIntent.addCategory(Intent.CATEGORY_LAUNCHER);
                popupIntent.addFlags(
                    Intent.FLAG_ACTIVITY_NEW_TASK
                        | Intent.FLAG_ACTIVITY_SINGLE_TOP
                        | Intent.FLAG_ACTIVITY_CLEAR_TOP
                        | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT
                );
                popupIntent.putExtra(EXTRA_OPEN_ORDER_POPUP, true);
                popupIntent.putExtra(EXTRA_ORDER_ID, orderId);
                popupIntent.putExtra(EXTRA_ORDER_CODE, orderCode);

                int requestCode = !orderCode.isEmpty()
                    ? Math.abs(orderCode.hashCode())
                    : (int) (System.currentTimeMillis() & 0x7fffffff);

                PendingIntent pendingIntent = PendingIntent.getActivity(
                    MainActivity.this,
                    requestCode,
                    popupIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                );

                if (hasPostNotificationsPermission()) {
                    Uri soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
                    NotificationCompat.Builder builder = new NotificationCompat.Builder(
                        MainActivity.this,
                        URGENT_ORDER_CHANNEL_ID
                    )
                        .setSmallIcon(getApplicationInfo().icon)
                        .setContentTitle(title)
                        .setContentText(body)
                        .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
                        .setPriority(NotificationCompat.PRIORITY_MAX)
                        .setCategory(NotificationCompat.CATEGORY_CALL)
                        .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                        .setSound(soundUri)
                        .setVibrate(new long[]{0, 350, 150, 350, 150, 500})
                        .setDefaults(NotificationCompat.DEFAULT_LIGHTS)
                        .setOnlyAlertOnce(false)
                        .setAutoCancel(true)
                        .setContentIntent(pendingIntent)
                        .setFullScreenIntent(pendingIntent, true);

                    NotificationManagerCompat.from(MainActivity.this).notify(requestCode, builder.build());
                }

                // Jika aplikasi di background dan izin tampil di atas aplikasi lain aktif, paksa buka pop-up ke depan layar
                if (!isAppInForeground && canDrawOverlaysInternal()) {
                    runOnUiThread(() -> {
                        try {
                            startActivity(popupIntent);
                        } catch (Exception ignored) {
                            // Tetap mengandalkan notifikasi heads-up & full-screen intent
                        }
                    });
                }
            } catch (Exception ignored) {
                // Abaikan error parsing payload agar bridge tetap aman
            }
        }

        @JavascriptInterface
        public String getPopupCapabilities() {
            try {
                JSONObject res = new JSONObject();
                res.put("available", true);
                res.put("notificationsEnabled", NotificationManagerCompat.from(MainActivity.this).areNotificationsEnabled());
                res.put("fullScreenIntentAllowed", canUseFullScreenIntentInternal());
                res.put("overlayAllowed", canDrawOverlaysInternal());
                return res.toString();
            } catch (Exception e) {
                return "{\"available\":true,\"notificationsEnabled\":true,\"fullScreenIntentAllowed\":true,\"overlayAllowed\":false}";
            }
        }

        @JavascriptInterface
        public void requestOverlayPermission() {
            runOnUiThread(() -> {
                try {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        Intent intent = new Intent(
                            Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                            Uri.parse("package:" + getPackageName())
                        );
                        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(intent);
                    }
                } catch (Exception ignored) {
                    // Abaikan jika ROM tidak mendukung intent khusus ini
                }
            });
        }

        @JavascriptInterface
        public void requestFullScreenIntentPermission() {
            runOnUiThread(() -> {
                try {
                    Intent intent;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
                        intent = new Intent(
                            Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT,
                            Uri.parse("package:" + getPackageName())
                        );
                    } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        intent = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
                        intent.putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName());
                    } else {
                        intent = new Intent(
                            Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                            Uri.parse("package:" + getPackageName())
                        );
                    }
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(intent);
                } catch (Exception ignored) {
                    // Abaikan jika ROM memblokir intent pengaturan
                }
            });
        }
    }
}
