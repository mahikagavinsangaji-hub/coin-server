import { a as __toESM } from "./IU03mCrw.js";
import { A as X, k as AnimatePresence } from "./BtMyWCJs.js";
import { r as require_react, t as require_jsx_runtime } from "./C-nO3EKH.js";
import { s as CircleCheck } from "./C0tnw9Uv.js";
import { t as motion } from "./HzhJjcRS.js";
// src/lib/orderNotice.ts
var PENDING_ORDERS_KEY_PREFIX = "mahika_pending_orders_v1_";
var SEEN_APPROVED_KEY_PREFIX = "mahika_seen_approved_v1_";
var RECENT_APPROVAL_WINDOW_MS = 18e4;
function readStringArray(key) {
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
	} catch {
		return [];
	}
}
function writeStringArray(key, items, maxItems = 30) {
	try {
		localStorage.setItem(key, JSON.stringify(items.slice(-maxItems)));
	} catch {}
}
function recordTrackedPendingOrder(noWa, orderCode) {
	if (!noWa || !orderCode) return;
	const key = `${PENDING_ORDERS_KEY_PREFIX}${noWa}`;
	const set = new Set(readStringArray(key));
	set.add(orderCode);
	writeStringArray(key, Array.from(set));
}
function markOrderApprovedSeen(noWa, orderCode) {
	if (!noWa || !orderCode) return;
	const pendingKey = `${PENDING_ORDERS_KEY_PREFIX}${noWa}`;
	const seenKey = `${SEEN_APPROVED_KEY_PREFIX}${noWa}`;
	const pendingSet = new Set(readStringArray(pendingKey));
	pendingSet.delete(orderCode);
	writeStringArray(pendingKey, Array.from(pendingSet));
	const seenSet = new Set(readStringArray(seenKey));
	seenSet.add(orderCode);
	writeStringArray(seenKey, Array.from(seenSet));
}
function detectNewlyApprovedOrder(noWa, recentOrders, totalCoins) {
	if (!noWa || recentOrders.length === 0) return null;
	const pendingKey = `${PENDING_ORDERS_KEY_PREFIX}${noWa}`;
	const seenKey = `${SEEN_APPROVED_KEY_PREFIX}${noWa}`;
	const pendingSet = new Set(readStringArray(pendingKey));
	const seenSet = new Set(readStringArray(seenKey));
	let newlyApproved = null;
	const nowMs = Date.now();
	for (const ord of recentOrders) {
		if (ord.status === "PENDING") {
			pendingSet.add(ord.order_code);
			continue;
		}
		if (ord.status === "APPROVED") {
			if (!seenSet.has(ord.order_code)) {
				const wasPending = pendingSet.has(ord.order_code);
				const approvedTimeStr = ord.processed_at || ord.created_at;
				const approvedMs = approvedTimeStr ? new Date(approvedTimeStr).getTime() : 0;
				const isFreshApproval = Number.isFinite(approvedMs) && nowMs - approvedMs <= RECENT_APPROVAL_WINDOW_MS;
				if ((wasPending || isFreshApproval) && !newlyApproved) newlyApproved = {
					order_code: ord.order_code,
					package_name: ord.package_name,
					package_type: ord.package_type,
					coin_amount: ord.coin_amount,
					duration_months: ord.duration_months,
					total_coins: totalCoins,
					approved_at: approvedTimeStr
				};
				seenSet.add(ord.order_code);
			}
			pendingSet.delete(ord.order_code);
		} else pendingSet.delete(ord.order_code);
	}
	writeStringArray(pendingKey, Array.from(pendingSet));
	writeStringArray(seenKey, Array.from(seenSet));
	return newlyApproved;
}
function buildNoticeFromSyncPayload(noWa, payload) {
	if (payload.event !== "ORDER_APPROVED" || !payload.order_code || payload.no_wa && payload.no_wa !== noWa) return null;
	const seenKey = `${SEEN_APPROVED_KEY_PREFIX}${noWa}`;
	if (new Set(readStringArray(seenKey)).has(payload.order_code)) return null;
	markOrderApprovedSeen(noWa, payload.order_code);
	return {
		order_code: payload.order_code,
		package_name: payload.package_name,
		package_type: payload.package_type,
		coin_amount: payload.coin_amount,
		duration_months: payload.duration_months,
		settled_cadangan: payload.settled_cadangan,
		total_coins: payload.total_coins,
		approved_at: payload.synced_at
	};
}
// src/components/PurchaseApprovedToast.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PurchaseApprovedToast = ({ notice, onClose }) => {
	const [paused, setPaused] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!notice || paused) return;
		const timer = window.setTimeout(() => {
			onClose();
		}, 9e3);
		return () => window.clearTimeout(timer);
	}, [
		notice,
		paused,
		onClose
	]);
	const benefitText = (() => {
		if (!notice) return "";
		if (notice.package_type === "UNLIMITED" || notice.package_type === "NEGO") return `Paket Unlimited ${notice.duration_months || 1} Bulan telah aktif`;
		if (notice.coin_amount && notice.coin_amount > 0) return `+${notice.coin_amount.toLocaleString("id-ID")} Coin Reguler ditambahkan`;
		return "Saldo akun Anda telah diperbarui otomatis";
	})();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y: 18,
			scale: .97
		},
		animate: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		exit: {
			opacity: 0,
			y: 12,
			scale: .98
		},
		transition: {
			duration: .22,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		onMouseEnter: () => setPaused(true),
		onMouseLeave: () => setPaused(false),
		role: "status",
		"aria-live": "polite",
		className: "fixed bottom-4 inset-x-4 z-50 sm:left-auto sm:bottom-6 sm:right-6 sm:w-[390px]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden rounded-2xl border border-emerald-200 bg-white p-4 shadow-xl shadow-slate-900/10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold tracking-tight text-slate-900",
								children: "Pembelian Berhasil"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								"aria-label": "Tutup notifikasi pembelian berhasil",
								className: "-mr-1 -mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs font-semibold text-emerald-700",
							children: benefitText
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500",
							children: [
								notice.package_name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-slate-700",
									children: notice.package_name
								}),
								notice.package_name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-slate-600",
									children: notice.order_code
								}),
								typeof notice.total_coins === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-semibold text-blue-700 tabular-nums",
									children: [
										"Saldo ",
										notice.total_coins.toLocaleString("id-ID"),
										" Coin"
									]
								})] })
							]
						})
					]
				})]
			}), !paused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { scaleX: 1 },
				animate: { scaleX: 0 },
				transition: {
					duration: 9,
					ease: "linear"
				},
				style: { transformOrigin: "left" },
				className: "absolute inset-x-0 bottom-0 h-[2.5px] bg-emerald-600/80"
			})]
		})
	}, notice.order_code) });
};
export { recordTrackedPendingOrder as i, buildNoticeFromSyncPayload as n, detectNewlyApprovedOrder as r, PurchaseApprovedToast as t };
