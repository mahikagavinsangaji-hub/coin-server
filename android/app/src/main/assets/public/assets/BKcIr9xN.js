import { a as __toESM } from "./IU03mCrw.js";
import { A as CircleCheck, C as QrCode, D as ExternalLink, O as Copy, S as RefreshCw, _ as X, a as formatWhatsAppDisplay, f as getClientStatus, g as AnimatePresence, h as subscribeClientCloudSync, i as formatJakartaDateTime, j as Check, l as createClientOrder, m as readClientCloudSnapshot, n as buildWhatsAppLink, o as normalizeWhatsApp, p as normalizeClientEmail, r as formatIDR, s as openExternalWhatsApp, t as computePackagePricing, u as fetchActivePackages, w as MessageCircle, x as ShoppingBag, y as Sparkles } from "./BiIxKq4y.js";
import { y as Download } from "./B94sgsYO.js";
import { t as motion } from "./HzhJjcRS.js";
import { r as require_react, t as require_jsx_runtime } from "./C-nO3EKH.js";
import { i as recordTrackedPendingOrder, n as buildNoticeFromSyncPayload, r as detectNewlyApprovedOrder, t as PurchaseApprovedToast } from "./moVIroyW.js";
// src/components/PusatCoinView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PusatCoinView = ({ activeWa, activeEmail = "", onChangeActiveWa, onChangeActiveEmail, onBackToDashboard, highlightedPkgId = null, promoClickSeq = 0 }) => {
	const [waInput, setWaInput] = (0, import_react.useState)(activeWa);
	const [emailInput, setEmailInput] = (0, import_react.useState)(activeEmail);
	const [packages, setPackages] = (0, import_react.useState)([]);
	const [statusData, setStatusData] = (0, import_react.useState)(null);
	const [createdOrder, setCreatedOrder] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [submittingPkgId, setSubmittingPkgId] = (0, import_react.useState)(null);
	const [copiedKey, setCopiedKey] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [approvedNotice, setApprovedNotice] = (0, import_react.useState)(null);
	const [focusedPromoPkgId, setFocusedPromoPkgId] = (0, import_react.useState)(highlightedPkgId);
	const [syncedAt, setSyncedAt] = (0, import_react.useState)(() => readClientCloudSnapshot()?.synced_at || "");
	const normalizedWa = normalizeWhatsApp(waInput);
	const loadPusatData = (0, import_react.useCallback)(async (forceRefresh = false, silent = false, targetWa = activeWa, targetEmail = activeEmail) => {
		if (!silent) setLoading(true);
		setErrorMsg(null);
		try {
			if (!targetWa) {
				const pkgs = await fetchActivePackages(forceRefresh);
				setPackages(Array.isArray(pkgs) ? pkgs : []);
				setStatusData(null);
				const snap = readClientCloudSnapshot();
				if (snap?.synced_at) setSyncedAt(snap.synced_at);
				return;
			}
			const [pkgs, st] = await Promise.all([fetchActivePackages(forceRefresh), getClientStatus(targetWa, targetEmail)]);
			const safePkgs = Array.isArray(pkgs) ? pkgs : [];
			const safeOrders = Array.isArray(st?.recent_orders) ? st.recent_orders : [];
			setPackages(safePkgs);
			setStatusData(st);
			const newlyApproved = detectNewlyApprovedOrder(targetWa, safeOrders, st?.client?.total_coins);
			if (newlyApproved) {
				setApprovedNotice(newlyApproved);
				setCreatedOrder((prev) => prev && prev.order_code === newlyApproved.order_code ? {
					...prev,
					status: "APPROVED"
				} : prev);
			}
			const snap = readClientCloudSnapshot();
			if (snap?.synced_at) setSyncedAt(snap.synced_at);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Gagal memuat daftar paket coin.";
			if (msg.includes("CLIENT_BLOCKED") || msg.includes("UNAUTHORIZED_CLIENT_BUILD") || msg.includes("EMAIL_ALREADY_BOUND") || msg.includes("WA_BOUND_TO_OTHER_EMAIL") || msg.includes("INVALID_CLIENT_EMAIL")) setStatusData(null);
			const snap = readClientCloudSnapshot();
			if (snap && Array.isArray(snap.packages) && snap.packages.length > 0) {
				setPackages(snap.packages);
				setSyncedAt(snap.synced_at);
			}
			if (!silent) setErrorMsg(msg);
		} finally {
			if (!silent) setLoading(false);
		}
	}, [activeWa, activeEmail]);
	(0, import_react.useEffect)(() => {
		setWaInput(activeWa);
		setEmailInput(activeEmail);
		loadPusatData(false, false, activeWa, activeEmail);
	}, [
		activeWa,
		activeEmail,
		loadPusatData
	]);
	(0, import_react.useEffect)(() => {
		const unsub = subscribeClientCloudSync((payload) => {
			if (payload.no_wa && payload.no_wa !== activeWa) return;
			const notice = buildNoticeFromSyncPayload(activeWa, payload);
			if (notice) {
				setApprovedNotice(notice);
				setCreatedOrder((prev) => prev && prev.order_code === notice.order_code ? {
					...prev,
					status: "APPROVED"
				} : prev);
			}
			loadPusatData(payload.event === "CONFIG_UPDATED", true, activeWa, activeEmail);
		});
		const onFocus = () => {
			loadPusatData(true, true, activeWa, activeEmail);
		};
		window.addEventListener("focus", onFocus);
		return () => {
			unsub();
			window.removeEventListener("focus", onFocus);
		};
	}, [
		activeWa,
		activeEmail,
		loadPusatData
	]);
	const hasPendingOrder = Boolean(createdOrder?.status === "PENDING" || statusData?.recent_orders?.some((ord) => ord.status === "PENDING"));
	(0, import_react.useEffect)(() => {
		if (!hasPendingOrder || !activeWa) return;
		const intervalId = window.setInterval(() => {
			if (document.visibilityState === "visible") loadPusatData(false, true, activeWa, activeEmail);
		}, 8e3);
		return () => window.clearInterval(intervalId);
	}, [
		hasPendingOrder,
		activeWa,
		activeEmail,
		loadPusatData
	]);
	(0, import_react.useEffect)(() => {
		if (!highlightedPkgId) return;
		setFocusedPromoPkgId(highlightedPkgId);
		const timer = window.setTimeout(() => {
			const targetEl = document.getElementById(`pkg-${highlightedPkgId}`);
			if (targetEl) targetEl.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}, 120);
		return () => window.clearTimeout(timer);
	}, [
		highlightedPkgId,
		promoClickSeq,
		packages.length
	]);
	const handleConfirmWa = (e) => {
		e.preventDefault();
		if (!normalizedWa) {
			setErrorMsg("Nomor HP/WA tidak valid. Wajib diawali 08 (contoh: 081234567890).");
			return;
		}
		const normEmail = normalizeClientEmail(emailInput);
		if (normEmail === null) {
			setErrorMsg("Format Email client tidak valid.");
			return;
		}
		setErrorMsg(null);
		if (normEmail !== activeEmail) onChangeActiveEmail?.(normEmail);
		if (normalizedWa !== activeWa) onChangeActiveWa(normalizedWa);
		else if (normEmail === activeEmail) loadPusatData(true, false, activeWa, normEmail);
	};
	const handleRefreshPackages = () => {
		setErrorMsg(null);
		setWaInput("");
		setEmailInput("");
		setCreatedOrder(null);
		setStatusData(null);
		setApprovedNotice(null);
		onChangeActiveEmail?.("");
		onChangeActiveWa("");
		loadPusatData(true, false, "", "");
	};
	const handleOrderPackage = async (pkg) => {
		const targetWa = normalizedWa || activeWa;
		if (!targetWa) {
			setErrorMsg("Masukkan Nomor HP/WA aktif terlebih dahulu (format 08...) sebelum memilih paket.");
			return;
		}
		const targetEmail = normalizeClientEmail(emailInput || activeEmail);
		if (targetEmail === null) {
			setErrorMsg("Format Email client tidak valid.");
			return;
		}
		if (targetEmail !== activeEmail) onChangeActiveEmail?.(targetEmail);
		if (targetWa !== activeWa) onChangeActiveWa(targetWa);
		if (pkg.package_type === "NEGO") {
			const adminWa = statusData?.payment_info.admin_wa || "081234567890";
			const msg = `Halo Admin Server, saya ingin nego Paket 1 Tahun Unlimited Coin.\nNomor HP/WA Akun: ${targetWa}${targetEmail ? `\nEmail Akun: ${targetEmail}` : ""}\nMohon informasi harga terbaiknya. Terima kasih.`;
			openExternalWhatsApp(buildWhatsAppLink(adminWa, msg));
			return;
		}
		const existingPendingSamePkg = statusData?.recent_orders?.find((ord) => ord.status === "PENDING" && ord.package_id === pkg.id && ord.no_wa === targetWa);
		if (existingPendingSamePkg) {
			setErrorMsg(`Pembelian ganda dicegah: sudah ada order PENDING (${existingPendingSamePkg.order_code}) untuk ${pkg.name} pada nomor ${formatWhatsAppDisplay(targetWa)}.`);
			return;
		}
		if (submittingPkgId) return;
		setSubmittingPkgId(pkg.id);
		setErrorMsg(null);
		try {
			const res = await createClientOrder(targetWa, pkg.id, targetEmail);
			recordTrackedPendingOrder(targetWa, res.order.order_code);
			setCreatedOrder({
				...res.order,
				qr_code_url: res.order.qr_code_url || res.payment_info.qr_code_url
			});
			await loadPusatData(false, true, targetWa, targetEmail);
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "Gagal membuat order pembelian coin.");
		} finally {
			setSubmittingPkgId(null);
		}
	};
	const handleCopy = (label, value) => {
		navigator.clipboard?.writeText(value).catch(() => {});
		setCopiedKey(label);
		setTimeout(() => setCopiedKey(null), 2e3);
	};
	const handleDownloadQr = (dataUrl, orderCode) => {
		if (!dataUrl) return;
		const a = document.createElement("a");
		a.href = dataUrl;
		a.download = `qr-${orderCode}.webp`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
	};
	const payment = statusData?.payment_info;
	const activeOrderQr = createdOrder?.qr_code_url || payment?.qr_code_url || "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-bold tracking-tight text-slate-900",
						children: "Pusat Coin — Aktivasi Otomatis via Nomor WA"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-slate-500",
						children: ["Tanpa input token manual. Setiap paket menampilkan QR Code sesuai nominal harga paket saat checkout dan tersinkron otomatis dengan cloud server.", syncedAt ? ` · Sinkron Cloud: ${formatJakartaDateTime(syncedAt)}` : ""]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleRefreshPackages,
						disabled: loading,
						className: "inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${loading ? "animate-spin" : ""}` }), "Segarkan Paket"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleConfirmWa,
					className: "mt-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "pusat-wa",
							className: "block text-xs font-bold text-slate-800",
							children: "1. Konfirmasi Nomor HP / WA & Email Tujuan Aktivasi (1 Email = 1 No HP · Bebas Device)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-500",
							children: [
								"Otomatis dinormalisasi ke format",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono font-semibold text-blue-700",
									children: normalizedWa || "Format harus 08..."
								}),
								(statusData?.client?.client_email || emailInput.trim()) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ml-2 font-mono text-slate-700",
									children: ["· ", statusData?.client?.client_email || emailInput.trim().toLowerCase()]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2 sm:flex-row sm:items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "pusat-wa",
								type: "tel",
								value: waInput,
								onChange: (e) => setWaInput(e.target.value),
								placeholder: "081234567890",
								className: "min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-blue-700 focus:outline-none sm:w-44"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "pusat-email",
								type: "email",
								value: emailInput,
								onChange: (e) => setEmailInput(e.target.value),
								placeholder: "Email (opsional)",
								className: "min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-blue-700 focus:outline-none sm:w-48"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "min-h-[44px] rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap",
								children: "Konfirmasi Akun"
							})
						]
					})]
				})]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-red-900",
				children: errorMsg
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: createdOrder && payment && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "checkout-order-title",
				className: "fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4",
				onClick: (e) => {
					if (e.target === e.currentTarget) setCreatedOrder(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 24,
						scale: .98
					},
					animate: {
						opacity: 1,
						y: 0,
						scale: 1
					},
					exit: {
						opacity: 0,
						y: 16,
						scale: .98
					},
					transition: {
						duration: .18,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase tracking-wide text-blue-700",
										children: "Order Dibuat · Berlaku 24 Jam"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										id: "checkout-order-title",
										className: "mt-0.5 font-mono text-xl font-extrabold text-slate-900",
										children: createdOrder.order_code
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-xs text-slate-500",
										children: [
											"HP/WA: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono text-slate-800",
												children: formatWhatsAppDisplay(createdOrder.no_wa)
											}),
											" ·",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: createdOrder.package_name }),
											" ·",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono text-blue-700",
												children: formatIDR(createdOrder.amount_idr)
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleCopy("order", createdOrder.order_code),
									className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap",
									children: [copiedKey === "order" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: "Salin Kode"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCreatedOrder(null),
									"aria-label": "Tutup jendela pembayaran",
									className: "flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto p-5 sm:p-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-5 md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "text-xs font-bold text-slate-900",
											children: [
												"1. Scan QR Code / Transfer (",
												formatIDR(createdOrder.amount_idr),
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-slate-600",
													children: ["Bank: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-slate-900",
														children: payment.bank_name
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-slate-600",
														children: [
															"No. Rekening:",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "font-mono text-sm text-slate-900",
																children: payment.bank_account_no
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => handleCopy("rek", payment.bank_account_no),
														className: "inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700",
														children: [copiedKey === "rek" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-emerald-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), "Salin"]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-slate-600",
													children: ["Atas Nama: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-slate-900",
														children: payment.bank_account_name
													})]
												})
											]
										}),
										activeOrderQr ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center gap-2 pt-1 text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: activeOrderQr,
												alt: `QR Code Pembayaran ${createdOrder.package_name}`,
												referrerPolicy: "no-referrer",
												className: "h-44 w-44 rounded-xl border border-slate-200 bg-white object-contain p-2 shadow-xs"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleDownloadQr(activeOrderQr, createdOrder.order_code),
												className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), "Unduh QR Code"]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white p-3 text-xs text-slate-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "h-4 w-4 shrink-0" }), "Admin belum mengunggah QR Code untuk paket ini. Silakan transfer ke nomor rekening di atas."]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col justify-between space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-xs font-bold text-slate-900",
												children: "2. Kirim Bukti Transfer ke WhatsApp Admin"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs leading-relaxed text-slate-600",
												children: [
													"Kirim bukti transfer beserta Kode Order",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "font-mono text-slate-900",
														children: createdOrder.order_code
													}),
													" ke WhatsApp Admin:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "font-mono text-blue-700",
														children: formatWhatsAppDisplay(payment.admin_wa)
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs leading-relaxed text-slate-500",
												children: [
													"Setelah Admin menyetujui order, segarkan Dashboard Client Anda — coin atau paket Unlimited aktif otomatis pada nomor ",
													formatWhatsAppDisplay(createdOrder.no_wa),
													"."
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												const msg = `Halo Admin Server, saya sudah melakukan pembayaran order coin:\nKode Order: ${createdOrder.order_code}\nNomor HP/WA Akun: ${createdOrder.no_wa}\nPaket: ${createdOrder.package_name}\nNominal: ${formatIDR(createdOrder.amount_idr)}\n\nBerikut saya lampirkan bukti transfernya. Terima kasih.`;
												openExternalWhatsApp(buildWhatsAppLink(payment.admin_wa, msg));
											},
											className: "flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }),
												"Kirim Bukti Transfer via WhatsApp",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: onBackToDashboard,
											className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100",
											children: "Kembali ke Dashboard Client"
										})]
									})]
								})]
							})
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
				children: packages.map((pkg) => {
					const isNego = pkg.package_type === "NEGO";
					const isBusy = submittingPkgId === pkg.id;
					const pricing = computePackagePricing(pkg);
					const isPromoFocused = focusedPromoPkgId === pkg.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: `pkg-${pkg.id}`,
						className: `flex flex-col justify-between rounded-2xl border p-5 transition-all ${isPromoFocused ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/25 shadow-sm" : isNego ? "border-blue-300 bg-blue-50/40" : "border-slate-200 bg-white"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs text-slate-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-700",
									children: pkg.package_type === "COIN" ? `${pkg.coin_amount.toLocaleString("id-ID")} Coin Reguler` : pkg.package_type === "UNLIMITED" ? `${pkg.duration_months} Bulan Unlimited` : "1 Tahun Unlimited"
								}), isNego ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-red-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-4 w-4 text-blue-700" })]
							}),
							pkg.promo_active && pkg.promo_poster_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: pkg.promo_poster_url,
									alt: `Poster Promosi ${pkg.name}`,
									referrerPolicy: "no-referrer",
									className: "h-20 w-full object-cover"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2.5 text-base font-bold text-slate-900",
								children: pkg.name
							}),
							isNego ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-bold tabular-nums text-blue-700",
								children: "Nego Admin Server"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2",
								children: [
									pricing.hasAdjustments && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xs text-slate-400 line-through",
										children: formatIDR(pricing.basePrice)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-2xl font-bold tabular-nums text-blue-700",
										children: formatIDR(pricing.finalPrice)
									}),
									pricing.hasAdjustments && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1 space-y-0.5 text-[11px] font-medium text-slate-600",
										children: [
											pricing.discountPercent > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-emerald-700",
												children: [
													"Diskon ",
													pricing.discountPercent,
													"% (-",
													formatIDR(pricing.discountAmount),
													")"
												]
											}),
											pricing.serviceFeePercent > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												"Biaya Layanan ",
												pricing.serviceFeePercent,
												"% (+",
												formatIDR(pricing.serviceFeeAmount),
												")"
											] }),
											pricing.taxPercent > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												"Pajak ",
												pricing.taxPercent,
												"% (+",
												formatIDR(pricing.taxAmount),
												")"
											] })
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs leading-relaxed text-slate-600",
								children: pkg.description
							}),
							!isNego && pkg.qr_code_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "h-3.5 w-3.5" }),
									"QR Code nominal ",
									formatIDR(pricing.finalPrice),
									" tersedia"
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: Boolean(submittingPkgId),
							onClick: () => handleOrderPackage(pkg),
							className: `mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-colors disabled:opacity-60 ${isNego ? "bg-red-600 hover:bg-red-700" : "bg-blue-700 hover:bg-blue-800"}`,
							children: isNego ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "Hubungi WhatsApp Admin Server"] }) : isBusy ? "Membuat Order..." : "Pilih Paket & Buat Order"
						})]
					}, pkg.id);
				})
			}),
			statusData && Array.isArray(statusData.recent_orders) && statusData.recent_orders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mb-3 text-base font-bold text-slate-900",
					children: ["5 Order Terakhir untuk ", formatWhatsAppDisplay(activeWa)]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-slate-100",
					children: statusData.recent_orders.map((ord) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs font-bold text-slate-900",
									children: ord.order_code
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-slate-300",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-blue-700",
									children: ord.package_name
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-xs text-slate-500",
							children: ["Dibuat: ", formatJakartaDateTime(ord.created_at)]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs font-semibold text-slate-700",
								children: ord.amount_idr > 0 ? formatIDR(ord.amount_idr) : "Nego WA"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `inline-flex items-center gap-1 text-xs font-bold ${ord.status === "APPROVED" ? "text-emerald-700" : ord.status === "PENDING" ? "text-amber-700" : ord.status === "REJECTED" ? "text-red-700" : "text-slate-500"}`,
								children: [ord.status === "APPROVED" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), ord.status]
							})]
						})]
					}, ord.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseApprovedToast, {
				notice: approvedNotice,
				onClose: () => setApprovedNotice(null)
			})
		]
	});
};
export { PusatCoinView };
