import { a as __toESM } from "./IU03mCrw.js";
import { A as CircleCheck, E as Infinity$1, N as ArrowRight, S as RefreshCw, a as formatWhatsAppDisplay, c as consumeClientCoins, d as getClientLogs, f as getClientStatus, h as subscribeClientCloudSync, i as formatJakartaDateTime, k as Coins, o as normalizeWhatsApp, p as normalizeClientEmail, v as TriangleAlert } from "./BiIxKq4y.js";
import { b as createLucideIcon, y as Download } from "./B94sgsYO.js";
import { r as require_react, t as require_jsx_runtime } from "./C-nO3EKH.js";
import { n as buildNoticeFromSyncPayload, r as detectNewlyApprovedOrder, t as PurchaseApprovedToast } from "./moVIroyW.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Layers = createLucideIcon("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldBan = createLucideIcon("shield-ban", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m4.243 5.21 14.39 12.472",
	key: "1c9a7c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Zap = createLucideIcon("zap", [["path", {
	d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
	key: "1xq2db"
}]]);
// src/components/ClientDashboardView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var ClientDashboardView = ({ activeWa, activeEmail = "", onChangeActiveWa, onChangeActiveEmail, onGoToPusatCoin }) => {
	const [waInput, setWaInput] = (0, import_react.useState)(activeWa);
	const [emailInput, setEmailInput] = (0, import_react.useState)(activeEmail);
	const [statusData, setStatusData] = (0, import_react.useState)(null);
	const [logs, setLogs] = (0, import_react.useState)([]);
	const [logsOffset, setLogsOffset] = (0, import_react.useState)(0);
	const [hasMoreLogs, setHasMoreLogs] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [actionBusy, setActionBusy] = (0, import_react.useState)(null);
	const [securityError, setSecurityError] = (0, import_react.useState)(null);
	const [actionMessage, setActionMessage] = (0, import_react.useState)(null);
	const [approvedNotice, setApprovedNotice] = (0, import_react.useState)(null);
	const normalizedPreview = normalizeWhatsApp(waInput);
	const loadClientData = (0, import_react.useCallback)(async (targetWa = activeWa, silent = false, targetEmail = activeEmail) => {
		if (!targetWa) {
			setStatusData(null);
			setLogs([]);
			setLogsOffset(0);
			setHasMoreLogs(false);
			setSecurityError(null);
			setLoading(false);
			return;
		}
		if (!silent) setLoading(true);
		setSecurityError(null);
		try {
			const [statusRes, logRows] = await Promise.all([getClientStatus(targetWa, targetEmail), getClientLogs(targetWa, 20, 0, targetEmail)]);
			const safeLogs = Array.isArray(logRows) ? logRows : [];
			const safeRecentOrders = Array.isArray(statusRes?.recent_orders) ? statusRes.recent_orders : [];
			setStatusData(statusRes);
			setLogs(safeLogs);
			setLogsOffset(safeLogs.length);
			setHasMoreLogs(safeLogs.length === 20);
			const newlyApproved = detectNewlyApprovedOrder(targetWa, safeRecentOrders, statusRes?.client?.total_coins);
			if (newlyApproved) setApprovedNotice(newlyApproved);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Gagal memuat status client.";
			if (msg.includes("UNAUTHORIZED_CLIENT_BUILD") || msg.includes("CLIENT_BLOCKED") || msg.includes("EMAIL_ALREADY_BOUND") || msg.includes("WA_BOUND_TO_OTHER_EMAIL") || msg.includes("INVALID_CLIENT_EMAIL")) {
				setSecurityError(msg);
				setStatusData(null);
			} else if (!silent) setActionMessage({
				type: "error",
				text: msg
			});
		} finally {
			if (!silent) setLoading(false);
		}
	}, [activeWa, activeEmail]);
	(0, import_react.useEffect)(() => {
		setWaInput(activeWa);
		setEmailInput(activeEmail);
		loadClientData(activeWa, false, activeEmail);
	}, [
		activeWa,
		activeEmail,
		loadClientData
	]);
	(0, import_react.useEffect)(() => {
		const unsubSync = subscribeClientCloudSync((payload) => {
			if (payload.no_wa && payload.no_wa !== activeWa) return;
			const notice = buildNoticeFromSyncPayload(activeWa, payload);
			if (notice) setApprovedNotice(notice);
			loadClientData(activeWa, true, activeEmail);
		});
		const onFocus = () => {
			loadClientData(activeWa, true, activeEmail);
		};
		window.addEventListener("focus", onFocus);
		return () => {
			unsubSync();
			window.removeEventListener("focus", onFocus);
		};
	}, [
		activeWa,
		activeEmail,
		loadClientData
	]);
	const hasPendingOrder = Boolean(statusData?.recent_orders?.some((ord) => ord.status === "PENDING"));
	(0, import_react.useEffect)(() => {
		if (!hasPendingOrder || !activeWa) return;
		const intervalId = window.setInterval(() => {
			if (document.visibilityState === "visible") loadClientData(activeWa, true, activeEmail);
		}, 8e3);
		return () => window.clearInterval(intervalId);
	}, [
		hasPendingOrder,
		activeWa,
		activeEmail,
		loadClientData
	]);
	const handleApplyWa = (e) => {
		e.preventDefault();
		if (!normalizedPreview) {
			setActionMessage({
				type: "error",
				text: "Format Nomor HP/WA tidak valid. Gunakan awalan 08 (contoh: 081234567890)."
			});
			return;
		}
		const normEmail = normalizeClientEmail(emailInput);
		if (normEmail === null) {
			setActionMessage({
				type: "error",
				text: "Format Email client tidak valid."
			});
			return;
		}
		setActionMessage(null);
		if (normEmail !== activeEmail) onChangeActiveEmail?.(normEmail);
		if (normalizedPreview !== activeWa) onChangeActiveWa(normalizedPreview);
		else if (normEmail === activeEmail) loadClientData(activeWa, false, normEmail);
	};
	const handleRefreshClick = () => {
		setActionMessage(null);
		setSecurityError(null);
		setWaInput("");
		setEmailInput("");
		setStatusData(null);
		setLogs([]);
		setLogsOffset(0);
		setHasMoreLogs(false);
		setApprovedNotice(null);
		onChangeActiveEmail?.("");
		onChangeActiveWa("");
	};
	const handleConsume = async (actionType) => {
		if (actionBusy || securityError) return;
		setActionBusy(actionType);
		setActionMessage(null);
		try {
			const refCode = `${actionType === "TRANSAKSI" ? "TRX" : "EXP"}-${Date.now().toString().slice(-6)}`;
			const res = await consumeClientCoins(activeWa, actionType, refCode, activeEmail);
			const addedUnits = Number(res.added_server_units || 0);
			const unitNotice = addedUnits > 0 ? ` (+${addedUnits} unit alokasi server dari aturan per 3 coin)` : "";
			if (res.maintenance_free) setActionMessage({
				type: "success",
				text: `${actionType === "TRANSAKSI" ? "Transaksi" : "Ekspor"} berhasil dalam Mode Maintenance (Transaksi Client Dibebaskan — 0 coin terpotong).`
			});
			else if (res.is_unlimited) setActionMessage({
				type: "success",
				text: `${actionType === "TRANSAKSI" ? "Transaksi" : "Ekspor"} berhasil dalam mode Unlimited (0 coin terpotong).${unitNotice}`
			});
			else setActionMessage({
				type: "success",
				text: `${actionType === "TRANSAKSI" ? "Transaksi (1 coin)" : "Ekspor (50 coin)"} berhasil. Rincian potong: Free ${res.deducted_free}, Reguler ${res.deducted_reguler}, Cadangan ${res.deducted_cadangan}.${unitNotice}`
			});
			await loadClientData(activeWa, false, activeEmail);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Aksi gagal diproses.";
			if (msg.includes("UNAUTHORIZED_CLIENT_BUILD") || msg.includes("CLIENT_BLOCKED") || msg.includes("EMAIL_ALREADY_BOUND") || msg.includes("WA_BOUND_TO_OTHER_EMAIL") || msg.includes("INVALID_CLIENT_EMAIL")) setSecurityError(msg);
			else {
				setActionMessage({
					type: "error",
					text: msg
				});
				await loadClientData(activeWa, false, activeEmail);
			}
		} finally {
			setActionBusy(null);
		}
	};
	const handleLoadMoreLogs = async () => {
		if (loading) return;
		setLoading(true);
		try {
			const more = await getClientLogs(activeWa, 20, logsOffset, activeEmail);
			const safeMore = Array.isArray(more) ? more : [];
			setLogs((prev) => [...prev, ...safeMore]);
			setLogsOffset((prev) => prev + safeMore.length);
			setHasMoreLogs(safeMore.length === 20);
		} catch (err) {
			setActionMessage({
				type: "error",
				text: err instanceof Error ? err.message : "Gagal memuat riwayat tambahan."
			});
		} finally {
			setLoading(false);
		}
	};
	const client = statusData?.client;
	const isMaintenanceFree = Boolean(statusData?.maintenance_mode || client?.maintenance_mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-xl font-bold tracking-tight text-slate-900",
							children: "Dashboard Client"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-slate-500",
							children: "Aturan 1 Email = 1 No HP (Bebas Device). Saldo & status diperbarui saat halaman dibuka, tombol segarkan ditekan, atau sebelum/sesudah transaksi."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleApplyWa,
						className: "flex flex-col gap-2 sm:flex-row sm:items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "client-wa-input",
								className: "mb-1 block text-xs font-semibold text-slate-700",
								children: "Nomor WhatsApp Aktif"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "client-wa-input",
								type: "tel",
								value: waInput,
								onChange: (e) => setWaInput(e.target.value),
								placeholder: "081234567890",
								className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20 sm:w-44"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "client-email-input",
								className: "mb-1 block text-xs font-semibold text-slate-700",
								children: "Email Client (Opsional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "client-email-input",
								type: "email",
								value: emailInput,
								onChange: (e) => setEmailInput(e.target.value),
								placeholder: "kasir@toko.id",
								className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20 sm:w-48"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "min-h-[44px] rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0",
								children: "Gunakan Akun"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleRefreshClick,
								disabled: loading,
								title: "Segarkan & kosongkan nomor WA client",
								className: "inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${loading ? "animate-spin" : ""}` }), "Segarkan"]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500",
					children: [
						activeWa ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Akun Terkonfirmasi:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-mono text-slate-900",
								children: formatWhatsAppDisplay(activeWa)
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-slate-500",
							children: "Belum ada nomor WA aktif (otomatis kosong saat disegarkan untuk mencegah transaksi ganda)."
						}),
						(client?.client_email || activeEmail) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Email Terhubung:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-mono text-blue-700",
								children: client?.client_email || activeEmail
							})
						] })] }),
						activeWa && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-emerald-700",
							children: "Bebas Device"
						})] }),
						normalizedPreview && normalizedPreview !== activeWa && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-blue-700",
							children: [
								"Normalisasi input: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-mono",
									children: normalizedPreview
								}),
								" (klik Gunakan Akun)"
							]
						})] }),
						statusData?.server_time_jakarta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono",
							children: ["Waktu Server WIB: ", statusData.server_time_jakarta]
						})] })
					]
				})]
			}),
			!activeWa && !securityError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-slate-800",
					children: "Masukkan Nomor WhatsApp Client Terlebih Dahulu"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-slate-500",
					children: [
						"Ketik nomor WA tujuan (awalan 08) lalu klik ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-slate-700",
							children: "Gunakan Nomor"
						}),
						". Saat halaman atau tombol ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-slate-700",
							children: "Segarkan"
						}),
						" ditekan, nomor otomatis dikosongkan agar tidak terjadi transaksi atau pembelian paket ganda."
					]
				})]
			}),
			securityError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "rounded-2xl border border-red-300 bg-red-50 p-6 text-red-950",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldBan, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-red-900",
								children: "Transaksi Dihentikan oleh Keamanan Server"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-red-800",
								children: securityError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => loadClientData(activeWa),
								className: "mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" }), "Periksa Status Server Kembali"]
							})
						]
					})]
				})
			}),
			!securityError && client && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				isMaintenanceFree && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-emerald-950",
							children: "Mode Maintenance Server Aktif — Transaksi Client Dibebaskan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-emerald-800",
							children: "Selama maintenance berlangsung, seluruh transaksi dan ekspor data tetap berjalan normal tanpa gangguan dan bebas potongan coin (0 coin)."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs font-bold text-emerald-800 shrink-0",
						children: "0 Coin · Bebas Hambatan"
					})]
				}),
				client.is_unlimited && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 rounded-2xl border border-blue-300 bg-blue-700 p-5 text-white sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Infinity$1, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold",
							children: "Mode Paket Unlimited Coin Aktif"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-blue-100",
							children: "Transaksi (1 coin) dan Ekspor (50 coin) tidak memotong saldo Coin Free, Reguler, maupun Cadangan hingga masa aktif selesai."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-mono text-xs font-semibold text-white shrink-0",
						children: ["Berlaku s/d: ", formatJakartaDateTime(client.unlimited_until)]
					})]
				}),
				!isMaintenanceFree && client.is_blocked_next_day && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alert",
					className: "flex flex-col gap-3 rounded-2xl border border-red-300 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-5 w-5 shrink-0 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-sm font-bold text-red-950",
							children: [
								"Transaksi Dihentikan (Saldo Habis Sejak ",
								client.stop_triggered_date,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-red-800",
							children: "Sesuai aturan server, transaksi hari berikutnya dihentikan sampai Anda membeli paket coin atau order disetujui Admin Server."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onGoToPusatCoin,
						className: "min-h-[42px] rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 whitespace-nowrap shrink-0",
						children: "Isi Ulang di Pusat Coin"
					})]
				}),
				!client.is_blocked_next_day && client.stop_next_day && !client.is_unlimited && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alert",
					className: "flex flex-col gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-5 w-5 shrink-0 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-medium text-red-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Peringatan Penghentian:" }), " Seluruh saldo coin Anda habis hari ini. Transaksi akan dihentikan mulai hari berikutnya (WIB) bila saldo belum terisi."]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onGoToPusatCoin,
						className: "min-h-[40px] rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 whitespace-nowrap shrink-0",
						children: "Beli Paket Coin"
					})]
				}),
				!client.stop_next_day && client.low_coin_warning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alert",
					className: "flex flex-col gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-5 w-5 shrink-0 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-medium text-amber-950",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Saldo Menipis:" }),
								" Sisa total coin Anda tinggal",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-bold",
									children: [client.total_coins, " coin"]
								}),
								" (ambang batas 15 coin). Segera isi ulang di Pusat Coin."
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onGoToPusatCoin,
						className: "min-h-[40px] rounded-xl bg-amber-700 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-800 whitespace-nowrap shrink-0",
						children: "Top Up Coin"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-slate-200 bg-white p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-700",
										children: "1. Coin Free (Prioritas Pertama)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "h-4 w-4 text-blue-700" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-mono text-3xl font-bold tabular-nums text-slate-900",
									children: client.coin_free
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-xs text-slate-500",
									children: [
										"Reset bulanan ke kuota ",
										statusData?.payment_info?.default_free_coins ?? 300,
										" coin · Siklus ",
										client.free_reset_month
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-slate-200 bg-white p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-700",
										children: "2. Coin Reguler (Prioritas Kedua)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4 text-blue-700" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-mono text-3xl font-bold tabular-nums text-blue-700",
									children: client.coin_reguler
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-slate-500",
									children: "Tidak hangus · Dipakai setelah Coin Free habis"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-slate-200 bg-white p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-700",
										children: "3. Coin Cadangan (Darurat)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-red-600" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-mono text-3xl font-bold tabular-nums text-slate-900",
									children: client.coin_cadangan
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-xs text-slate-500",
									children: [
										"Terisi ulang ",
										statusData?.payment_info?.default_cadangan_coins ?? 100,
										" / 3 bulan ·",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: client.cadangan_terpakai > 0 ? "font-semibold text-red-700" : "",
											children: ["Terpakai belum lunas: ", client.cadangan_terpakai]
										})
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-6 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-slate-900",
									children: "Operasional Client"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500",
									children: "Biaya: 1 Coin / Transaksi · 50 Coin / Ekspor"
								})]
							}),
							actionMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "status",
								className: `rounded-xl border p-3.5 text-xs font-medium ${actionMessage.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"}`,
								children: actionMessage.text
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: Boolean(actionBusy) || !isMaintenanceFree && client.is_blocked_next_day,
									onClick: () => handleConsume("TRANSAKSI"),
									className: "flex min-h-[52px] items-center justify-between rounded-xl bg-blue-700 px-4 py-3 text-left text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2.5 text-sm font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4 shrink-0" }), actionBusy === "TRANSAKSI" ? "Memproses..." : "Jalankan 1 Transaksi"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-xs font-semibold text-blue-100",
										children: isMaintenanceFree || client.is_unlimited ? "0 Coin" : "-1 Coin"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: Boolean(actionBusy) || !isMaintenanceFree && client.is_blocked_next_day,
									onClick: () => handleConsume("EKSPOR"),
									className: "flex min-h-[52px] items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-3 text-left text-slate-900 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2.5 text-sm font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 shrink-0 text-red-600" }), actionBusy === "EKSPOR" ? "Memproses..." : "Ekspor Data"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-xs font-semibold text-slate-600",
										children: isMaintenanceFree || client.is_unlimited ? "0 Coin" : "-50 Coin"
									})]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "Ringkasan Pemakaian & Paket"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 space-y-2 text-xs text-slate-600",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total Saldo Tersedia" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-bold text-slate-900 tabular-nums",
										children: [client.total_coins, " Coin"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unit Alokasi Server (Per 3 Coin)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-bold text-blue-700 tabular-nums",
										children: [
											client.server_purchase_units,
											" Unit (progres ",
											client.used_coin_accumulator,
											"/3)"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pelunasan Cadangan Otomatis" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold text-slate-900 tabular-nums",
										children: client.cadangan_terpakai > 0 ? `Dipotong ${client.cadangan_terpakai} saat top up reguler` : "Lunas (0)"
									})]
								})
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onGoToPusatCoin,
							className: "mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700",
							children: ["Beli Coin atau Paket Unlimited di Pusat Coin", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-slate-900",
								children: "Riwayat Mutasi Coin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500",
								children: "Maks 20 baris per muat"
							})]
						}),
						logs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-8 text-center text-xs text-slate-500",
							children: "Belum ada mutasi coin tercatat untuk nomor WhatsApp ini."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[540px] text-left text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-slate-200 text-slate-500",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 pr-4 font-semibold",
											children: "Tipe Mutasi"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 px-3 font-semibold",
											children: "Referensi"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 px-3 text-right font-semibold",
											children: "Perubahan"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 px-3 text-right font-semibold",
											children: "Saldo Akhir"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 pl-3 text-right font-semibold",
											children: "Waktu (WIB)"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-slate-100",
									children: logs.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-slate-50/70",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 pr-4 font-semibold text-slate-800",
												children: row.tipe_mutasi
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-mono text-slate-500",
												children: row.referensi_kode || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: `py-2.5 px-3 text-right font-mono font-semibold tabular-nums ${row.perubahan_coin > 0 ? "text-emerald-700" : row.perubahan_coin < 0 ? "text-red-700" : "text-blue-700"}`,
												children: row.perubahan_coin > 0 ? `+${row.perubahan_coin}` : row.perubahan_coin
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono tabular-nums text-slate-900",
												children: row.saldo_setelah
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 pl-3 text-right font-mono text-slate-500",
												children: formatJakartaDateTime(row.waktu)
											})
										]
									}, row.id))
								})]
							})
						}),
						hasMoreLogs && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleLoadMoreLogs,
								disabled: loading,
								className: "min-h-[40px] rounded-xl border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
								children: loading ? "Memuat..." : "Muat 20 Log Berikutnya"
							})
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseApprovedToast, {
				notice: approvedNotice,
				onClose: () => setApprovedNotice(null)
			})
		]
	});
};
export { ClientDashboardView };
