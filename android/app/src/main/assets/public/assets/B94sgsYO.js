import { a as __toESM } from "./IU03mCrw.js";
import { r as require_react } from "./C-nO3EKH.js";
import { t as Capacitor } from "./DEVQNbqY.js";
import { t as createClient } from "./Dv40MIY4.js";
// node_modules/lucide-react/dist/esm/shared/src/utils.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
};
// node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
// node_modules/lucide-react/dist/esm/Icon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = (0, import_react.forwardRef)(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => (0, import_react.createElement)("svg", {
	ref,
	...defaultAttributes,
	width: size,
	height: size,
	stroke: color,
	strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
	className: mergeClasses("lucide", className),
	...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
	...rest
}, [...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
// node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = (0, import_react.forwardRef)(({ className, ...props }, ref) => (0, import_react.createElement)(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]);
// src/lib/supabaseClient.ts
var envSupabaseUrl = "https://sougwmixswttcmhmpkru.supabase.co".trim().replace(/\/+$/, "");
var envSupabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNvdWd3bWl4c3d0dGNtaG1wa3J1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MzE3NDQsImV4cCI6MjExMjIwNzc0NH0.VeNCIUmeKbXPFnsxAKqpMKjagnJKqlrkhDMKgnhQ1yM".trim();
var envApiBaseUrl = "https://sougwmixswttcmhmpkru.supabase.co".trim().replace(/\/+$/, "");
var CUSTOM_SERVER_URL_KEY = "cs_custom_server_url_v1";
var RUNTIME_SUPABASE_CFG_KEY = "cs_runtime_supabase_cfg_v1";
var APP_SIGNATURE = "CS-WEB-APK-2026-SIG".trim();
var serverHydratedConfig = null;
var serverHydrationDone = false;
var cachedClient = null;
var cachedClientKey = "";
var configChangeListeners = /* @__PURE__ */ new Set();
var dbDisconnectListeners = /* @__PURE__ */ new Set();
var cacheClearListeners = /* @__PURE__ */ new Set();
var PENDING_CACHE_SWEEP_KEY = "cs_pending_cache_sweep_v1";
var TRANSIENT_CACHE_EXACT_KEYS = [
	"cs_packages_cache_v2",
	"cs_packages_cache_v3",
	"cs_dashboard_cache_v2",
	"cs_dashboard_cache_v3",
	"cs_client_cloud_snapshot_v1",
	"mahika_client_cloud_snapshot",
	"cs_client_sync_tick_v1",
	"cs_admin_order_tick_v1",
	"cs_last_daily_ping_ymd_v1",
	"cs_last_daily_ping_info_v1",
	"cs_active_client_wa_v1",
	"cs_active_client_wa_v2"
];
var ADMIN_SESSION_KEY = "cs_admin_session_v1";
var ADMIN_SESSION_TARGET_KEY = "cs_admin_session_supabase_url_v1";
function recordAdminSessionTarget(explicitUrl) {
	if (typeof window === "undefined") return;
	const target = (explicitUrl ?? getActiveSupabaseUrl()).trim().replace(/\/+$/, "") || "__sandbox__";
	try {
		localStorage.setItem(ADMIN_SESSION_TARGET_KEY, target);
	} catch {}
}
function clearStaleAdminSessionOnTargetChange(newUrl) {
	if (typeof window === "undefined") return false;
	const nextTarget = (newUrl ?? getActiveSupabaseUrl()).trim().replace(/\/+$/, "") || "__sandbox__";
	try {
		const prevTarget = localStorage.getItem(ADMIN_SESSION_TARGET_KEY);
		if (prevTarget && prevTarget !== nextTarget) {
			localStorage.removeItem(ADMIN_SESSION_KEY);
			localStorage.removeItem(ADMIN_SESSION_TARGET_KEY);
			sessionStorage.removeItem(ADMIN_SESSION_KEY);
			return true;
		}
	} catch {}
	return false;
}
function isDatabaseConnectionError(rawMessage) {
	const msg = (rawMessage || "").trim();
	if (!msg) return false;
	const upper = msg.toUpperCase();
	const lower = msg.toLowerCase();
	if (upper.includes("INVALID_CREDENTIALS") || upper.includes("INVALID_OLD_PASSWORD") || upper.includes("WEAK_CREDENTIALS") || upper.includes("UNAUTHORIZED_ADMIN_SESSION") || upper.includes("INSUFFICIENT_COINS") || upper.includes("NEXT_DAY_STOPPED") || upper.includes("CLIENT_BLOCKED") || upper.includes("DEVICE_LOCKED") || upper.includes("EMAIL_ALREADY_BOUND") || upper.includes("WA_BOUND_TO_OTHER_EMAIL") || upper.includes("INVALID_CLIENT_EMAIL") || upper.includes("INVALID_WA_NUMBER") || upper.includes("INVALID_ADMIN_WA") || upper.includes("INVALID_DELTA") || upper.includes("INVALID_BUCKET") || upper.includes("CUSTOMER_NOT_FOUND") || upper.includes("ORDER_ALREADY_PROCESSED") || upper.includes("ORDER_EXPIRED") || upper.includes("PACKAGE_NOT_FOUND") || upper.includes("UNAUTHORIZED_CLIENT_BUILD") || upper.includes("QR_IMAGE_TOO_LARGE") || upper.includes("POSTER_IMAGE_TOO_LARGE") || upper.includes("PAYLOAD_TOO_LARGE") || upper.includes("SCHEMA_NOT_READY") || upper.includes("PGRST202") || upper.includes("PGRST203")) return false;
	return upper.includes("SERVER_UNREACHABLE") || upper.includes("SUPABASE_CONFIG_ERROR") || upper.includes("APK_BACKEND_UNCONFIGURED") || upper.includes("TIMEOUT_NETWORK") || upper.includes("OFFLINE_NETWORK") || upper.includes("SERVER_INVALID_RESPONSE") || lower.includes("failed to fetch") || lower.includes("networkerror") || lower.includes("load failed") || lower.includes("fetch failed") || lower.includes("database tidak terhubung") || lower.includes("sedang paused") || lower.includes("http 502") || lower.includes("http 503") || lower.includes("http 504");
}
function notifyDatabaseDisconnected(reason) {
	const cleanReason = (reason || "").trim() || "Koneksi ke database Supabase terputus. Silakan periksa dan hubungkan kembali.";
	for (const listener of dbDisconnectListeners) try {
		listener(cleanReason);
	} catch {}
}
function subscribeDatabaseDisconnected(listener) {
	dbDisconnectListeners.add(listener);
	return () => {
		dbDisconnectListeners.delete(listener);
	};
}
function subscribeAppCacheClear(listener) {
	cacheClearListeners.add(listener);
	return () => {
		cacheClearListeners.delete(listener);
	};
}
function clearAppCaches(options) {
	if (typeof window === "undefined") return;
	const preserveNavigation = Boolean(options?.preserveNavigation);
	const includeAuth = Boolean(options?.includeAuth);
	try {
		sessionStorage.clear();
	} catch {}
	try {
		const keysToRemove = new Set(TRANSIENT_CACHE_EXACT_KEYS);
		if (!preserveNavigation) {
			keysToRemove.add("cs_active_route_v1");
			keysToRemove.add("cs_active_admin_tab_v1");
		}
		if (includeAuth) {
			keysToRemove.add(ADMIN_SESSION_KEY);
			keysToRemove.add(ADMIN_SESSION_TARGET_KEY);
		}
		for (let i = 0; i < localStorage.length; i++) {
			const k = localStorage.key(i);
			if (!k) continue;
			if (k.startsWith("mahika_pending_orders_") || k.startsWith("mahika_seen_approved_") || k.startsWith("cs_dashboard_cache") || k.startsWith("cs_packages_cache")) keysToRemove.add(k);
		}
		for (const key of keysToRemove) try {
			localStorage.removeItem(key);
		} catch {}
		localStorage.setItem(PENDING_CACHE_SWEEP_KEY, "1");
	} catch {}
	for (const listener of cacheClearListeners) try {
		listener();
	} catch {}
	try {
		if ("caches" in window) caches.keys().then((names) => Promise.all(names.map((name) => caches.delete(name)))).then(() => {
			try {
				localStorage.removeItem(PENDING_CACHE_SWEEP_KEY);
			} catch {}
		}).catch(() => {});
	} catch {}
}
function completePendingCacheSweep() {
	if (typeof window === "undefined") return;
	try {
		if (localStorage.getItem(PENDING_CACHE_SWEEP_KEY) === "1") clearAppCaches({
			preserveNavigation: true,
			includeAuth: false
		});
	} catch {}
}
function isValidSupabaseUrl(raw) {
	const cleaned = (raw || "").trim().replace(/\/+$/, "");
	if (!cleaned.startsWith("https://")) return false;
	try {
		const parsed = new URL(cleaned);
		return parsed.protocol === "https:" && parsed.hostname.includes(".");
	} catch {
		return false;
	}
}
function isValidSupabaseAnonKey(raw) {
	const cleaned = (raw || "").trim();
	return cleaned.length > 20 && !/\s/.test(cleaned);
}
function extractProjectRefFromUrl(url) {
	try {
		const match = new URL(url).hostname.match(/^([a-z0-9-]+)\.supabase\./i);
		return match ? match[1] : "";
	} catch {
		return "";
	}
}
function readStoredRuntimeSupabaseCfg() {
	if (typeof window === "undefined") return null;
	try {
		const raw = localStorage.getItem(RUNTIME_SUPABASE_CFG_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		const url = (parsed.url || "").trim().replace(/\/+$/, "");
		const anonKey = (parsed.anonKey || "").trim();
		if (!isValidSupabaseUrl(url) || !isValidSupabaseAnonKey(anonKey)) return null;
		return {
			url,
			anonKey,
			projectRef: (parsed.projectRef || "").trim() || extractProjectRefFromUrl(url),
			projectName: (parsed.projectName || "").trim(),
			email: (parsed.email || "").trim().toLowerCase()
		};
	} catch {
		return null;
	}
}
function notifySupabaseConfigChange() {
	cachedClient = null;
	cachedClientKey = "";
	for (const listener of configChangeListeners) try {
		listener();
	} catch {}
}
function subscribeSupabaseConfigChange(listener) {
	configChangeListeners.add(listener);
	return () => {
		configChangeListeners.delete(listener);
	};
}
function getActiveSupabaseMeta() {
	const runtime = readStoredRuntimeSupabaseCfg();
	if (runtime) return {
		url: runtime.url,
		anonKey: runtime.anonKey,
		projectRef: runtime.projectRef || extractProjectRefFromUrl(runtime.url),
		projectName: runtime.projectName || "",
		email: runtime.email || "",
		source: "runtime"
	};
	if (serverHydratedConfig && isValidSupabaseUrl(serverHydratedConfig.url) && isValidSupabaseAnonKey(serverHydratedConfig.anonKey)) return {
		url: serverHydratedConfig.url,
		anonKey: serverHydratedConfig.anonKey,
		projectRef: serverHydratedConfig.projectRef || extractProjectRefFromUrl(serverHydratedConfig.url),
		projectName: serverHydratedConfig.projectName || "",
		email: serverHydratedConfig.email || "",
		source: "server"
	};
	if (isValidSupabaseUrl(envSupabaseUrl) && isValidSupabaseAnonKey(envSupabaseAnonKey)) return {
		url: envSupabaseUrl,
		anonKey: envSupabaseAnonKey,
		projectRef: extractProjectRefFromUrl(envSupabaseUrl),
		projectName: "",
		email: "",
		source: "env"
	};
	return {
		url: "",
		anonKey: "",
		projectRef: "",
		projectName: "",
		email: "",
		source: "none"
	};
}
function isSupabaseReady() {
	const meta = getActiveSupabaseMeta();
	return isValidSupabaseUrl(meta.url) && isValidSupabaseAnonKey(meta.anonKey);
}
function getActiveSupabaseUrl() {
	return getActiveSupabaseMeta().url;
}
function getActiveSupabaseAnonKey() {
	return getActiveSupabaseMeta().anonKey;
}
function getSupabaseClient() {
	const meta = getActiveSupabaseMeta();
	if (!isValidSupabaseUrl(meta.url) || !isValidSupabaseAnonKey(meta.anonKey)) {
		cachedClient = null;
		cachedClientKey = "";
		return null;
	}
	const nextKey = `${meta.url}::${meta.anonKey}`;
	if (cachedClient && cachedClientKey === nextKey) return cachedClient;
	cachedClient = createClient(meta.url, meta.anonKey, {
		auth: {
			persistSession: false,
			autoRefreshToken: false
		},
		realtime: { params: { eventsPerSecond: 10 } }
	});
	cachedClientKey = nextKey;
	return cachedClient;
}
async function hydrateSupabaseConfigFromServer(force = false) {
	if (typeof window === "undefined") return isSupabaseReady();
	if (serverHydrationDone && !force) return isSupabaseReady();
	if (isCapacitorNative() && !getApiBaseUrl()) {
		serverHydrationDone = true;
		return isSupabaseReady();
	}
	const controller = new AbortController();
	const timeoutId = window.setTimeout(() => controller.abort(), 5e3);
	try {
		const res = await fetch(resolveApiUrl("/api/supabase/public-config"), {
			method: "GET",
			signal: controller.signal
		});
		const trimmed = (await res.text().catch(() => "")).trim();
		if (!res.ok || !trimmed.startsWith("{")) {
			serverHydrationDone = true;
			return isSupabaseReady();
		}
		const data = JSON.parse(trimmed);
		serverHydrationDone = true;
		if (data.configured && data.supabaseUrl && data.supabaseAnonKey && isValidSupabaseUrl(data.supabaseUrl) && isValidSupabaseAnonKey(data.supabaseAnonKey)) {
			const prevMeta = getActiveSupabaseMeta();
			serverHydratedConfig = {
				url: data.supabaseUrl.trim().replace(/\/+$/, ""),
				anonKey: data.supabaseAnonKey.trim(),
				projectRef: (data.projectRef || "").trim() || extractProjectRefFromUrl(data.supabaseUrl),
				projectName: (data.projectName || "").trim(),
				email: (data.email || "").trim().toLowerCase()
			};
			if (prevMeta.source !== "runtime" && (prevMeta.url !== serverHydratedConfig.url || prevMeta.anonKey !== serverHydratedConfig.anonKey)) {
				clearStaleAdminSessionOnTargetChange(serverHydratedConfig.url);
				notifySupabaseConfigChange();
			}
			return true;
		}
		return isSupabaseReady();
	} catch {
		serverHydrationDone = true;
		return isSupabaseReady();
	} finally {
		window.clearTimeout(timeoutId);
	}
}
function isCapacitorNative() {
	if (typeof window === "undefined") return false;
	try {
		if (Capacitor.isNativePlatform()) return true;
	} catch {}
	const proto = window.location?.protocol || "";
	return proto === "capacitor:" || proto === "ionic:" || proto === "file:";
}
function normalizeServerUrl(raw) {
	const trimmed = (raw || "").trim().replace(/\/+$/, "");
	if (!trimmed) return null;
	try {
		const parsed = new URL(trimmed);
		const isHttps = parsed.protocol === "https:";
		const isLocalHttp = parsed.protocol === "http:" && (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1" || parsed.hostname === "10.0.2.2" || parsed.hostname.startsWith("192.168.") || parsed.hostname.startsWith("10."));
		if (!isHttps && !isLocalHttp) return null;
		return parsed.origin;
	} catch {
		return null;
	}
}
function getCustomServerUrl() {
	if (typeof window === "undefined") return "";
	try {
		return normalizeServerUrl(localStorage.getItem(CUSTOM_SERVER_URL_KEY) || "") || "";
	} catch {
		return "";
	}
}
function setCustomServerUrl(url) {
	if (typeof window === "undefined") return null;
	const cleaned = url.trim();
	if (!cleaned) {
		try {
			localStorage.removeItem(CUSTOM_SERVER_URL_KEY);
		} catch {}
		serverHydrationDone = false;
		return "";
	}
	const normalized = normalizeServerUrl(cleaned);
	if (!normalized) return null;
	try {
		localStorage.setItem(CUSTOM_SERVER_URL_KEY, normalized);
	} catch {}
	serverHydrationDone = false;
	return normalized;
}
function getApiBaseUrl() {
	const custom = getCustomServerUrl();
	if (custom) return custom;
	return normalizeServerUrl(envApiBaseUrl) || "";
}
function resolveApiUrl(path) {
	const cleanPath = path.startsWith("/") ? path : `/${path}`;
	const base = getApiBaseUrl();
	return base ? `${base}${cleanPath}` : cleanPath;
}
export { subscribeDatabaseDisconnected as _, getActiveSupabaseUrl as a, createLucideIcon as b, hydrateSupabaseConfigFromServer as c, isSupabaseReady as d, notifyDatabaseDisconnected as f, subscribeAppCacheClear as g, setCustomServerUrl as h, getActiveSupabaseAnonKey as i, isCapacitorNative as l, resolveApiUrl as m, clearAppCaches as n, getApiBaseUrl as o, recordAdminSessionTarget as p, completePendingCacheSweep as r, getSupabaseClient as s, APP_SIGNATURE as t, isDatabaseConnectionError as u, subscribeSupabaseConfigChange as v, Download as y };
