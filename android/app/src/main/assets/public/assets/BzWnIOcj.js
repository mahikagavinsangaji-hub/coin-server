import { a as __toESM } from "./IU03mCrw.js";
import { B as createLucideIcon, C as Smartphone, L as Check, M as Download, N as Database, O as Lock, P as Copy, R as BookOpen, _ as schema_default, g as subscribeSupabaseConfigChange, h as isSupabaseReady } from "./Cix2FJmn.js";
import { r as require_react, t as require_jsx_runtime } from "./C-nO3EKH.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Workflow = createLucideIcon("workflow", [
	["rect", {
		width: "8",
		height: "8",
		x: "3",
		y: "3",
		rx: "2",
		key: "by2w9f"
	}],
	["path", {
		d: "M7 11v4a2 2 0 0 0 2 2h4",
		key: "xkn7yn"
	}],
	["rect", {
		width: "8",
		height: "8",
		x: "13",
		y: "13",
		rx: "2",
		key: "1cgmvn"
	}]
]);
// src/components/DocumentationView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DocumentationView = () => {
	const [copiedSql, setCopiedSql] = (0, import_react.useState)(false);
	const [supabaseConnected, setSupabaseConnected] = (0, import_react.useState)(() => isSupabaseReady());
	(0, import_react.useEffect)(() => {
		return subscribeSupabaseConfigChange(() => setSupabaseConnected(isSupabaseReady()));
	}, []);
	const handleCopySql = () => {
		navigator.clipboard?.writeText(schema_default).catch(() => {});
		setCopiedSql(true);
		setTimeout(() => setCopiedSql(false), 2500);
	};
	const handleDownloadSql = () => {
		const blob = new Blob([schema_default], { type: "text/sql;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "coin_server_supabase_schema.sql";
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-bold tracking-tight text-slate-900",
						children: "Dokumentasi Server, Skema Supabase & Kesiapan Web / APK"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-slate-500",
						children: "Panduan operasional lengkap Admin Server, aturan bisnis coin anti-ambiguitas, serta konfigurasi build produksi Web dan Android APK."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-semibold text-slate-700",
						children: [
							"Mode Koneksi Aktif:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: supabaseConnected ? "text-emerald-700" : "text-blue-700",
								children: supabaseConnected ? "Supabase Production RPC" : "Server Preview Lokal (Siap Migrasi Supabase)"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-5 w-5 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-slate-900",
								children: "1. Koneksi Supabase & Skrip SQL Lengkap"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleCopySql,
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
								children: [copiedSql ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), copiedSql ? "Skrip SQL Tersalin" : "Salin Skrip SQL"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleDownloadSql,
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), "Unduh schema.sql"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-decimal space-y-2 pl-5 text-xs leading-relaxed text-slate-700",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Buat proyek baru di ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Supabase" }),
								", lalu buka menu ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SQL Editor" }),
								" dan jalankan seluruh isi skrip ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono text-blue-700",
									children: "supabase/schema.sql"
								}),
								". Skrip ini membuat tabel konfigurasi kecil terpisah (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "server_settings"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "admin_credentials"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "coin_packages"
								}),
								"), tabel bertumbuh besar ber-index (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "clients"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "coin_orders"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "coin_logs"
								}),
								"), RLS ketat, serta fungsi RPC atomik berbasis ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "Asia/Jakarta"
								}),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Buka ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Project Settings → API" }),
								" di Supabase, salin ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Project URL" }),
								" dan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "anon public key" }),
								" (JANGAN pernah menaruh ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "service_role"
								}),
								" key di aplikasi client atau APK!)."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Atur environment variable di file ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: ".env"
								}),
								" / Secrets: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "VITE_SUPABASE_URL"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "VITE_SUPABASE_ANON_KEY"
								}),
								", dan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "VITE_APP_SIGNATURE"
								}),
								" (samakan dengan kolom ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "client_app_signature"
								}),
								" di tabel ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "server_settings"
								}),
								")."
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "max-h-72 overflow-auto rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100",
						children: schema_default
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "2. Keamanan Admin, Kill-Switch & Integritas"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-700",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Kredensial Aman & Hashing:" }),
								" Kredensial admin disimpan di database dalam bentuk hash (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "pgcrypto bcrypt"
								}),
								" di Supabase / ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "scrypt"
								}),
								" di server lokal) dan tidak pernah ditampilkan sebagai petunjuk di halaman Login Admin. Ubah username/password melalui menu ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pengaturan Server" }),
								" setelah memverifikasi password lama."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Autentikasi Admin Langsung:" }),
								" Login admin memverifikasi kecocokan username dan password ter-hash tanpa pemblokiran percobaan gagal berulang maupun penguncian token sesi (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "approve_order"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "reject_order"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "expire_stale_orders"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "update_settings"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "manage_packages"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "update_admin_credentials"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "toggle_kill_switch"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "set_client_access"
								}),
								")."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Kill-Switch Global & Blokir Client:" }),
								" Aktifkan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "maintenance_mode"
								}),
								" untuk membebaskan transaksi & ekspor client (0 coin, tanpa mengganggu operasional client selama perbaikan), aktifkan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "block_unauthorized_client"
								}),
								" untuk menolak build APK/Web dengan signature tidak cocok, atau blokir client tertentu per nomor WA melalui menu ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Koneksi Client" }),
								" maupun ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pelanggan" }),
								". Setiap pembaruan paket & pembayaran di Admin otomatis tersinkronisasi ke Client dan tersimpan di snapshot cloud Client."
							] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, { className: "h-5 w-5 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "3. Alur Coin, Koneksi Client & Order Otomatis WA"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-700",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Modul Penghubung Server ↔ Client:" }),
								" Buka menu ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Koneksi Client" }),
								" untuk melihat Kode Server (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "server_code"
								}),
								"), menyalin konfigurasi koneksi publik (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: ".env"
								}),
								" / URL Supabase + Anon Key), serta mengunduh modul SDK siap pakai ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "src/lib/clientConnector.ts"
								}),
								" untuk aplikasi Web/APK eksternal."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Format HP 08 & QR Code Per Paket:" }),
								" Seluruh nomor WA pelanggan dinormalisasi ke format ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "08xxxxxxxxxx"
								}),
								" (otomatis dikonversi ke ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "628..."
								}),
								" saat membuka tautan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "wa.me"
								}),
								"). Admin dapat mengunggah QR Code khusus untuk setiap paket sesuai nominal harganya masing-masing."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Menu Manajemen Pelanggan:" }), " Admin dapat mencari pelanggan, memberi nama & catatan CRM, menyesuaikan saldo coin (Free/Reguler/Cadangan) dengan log audit, mengaktifkan/mencabut Unlimited, mengekspor CSV, serta memblokir akses pelanggan tertentu."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Prioritas Pemotongan:" }),
								" 1 Transaksi = 1 Coin, 1 Ekspor = 50 Coin. Selama ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "unlimited_until > now()"
								}),
								", saldo tidak dipotong. Saat normal, pemotongan berurutan: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Coin Free" }),
								" (reset bulanan) → ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Coin Reguler" }),
								" (tidak hangus) → ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Coin Cadangan" }),
								" (reset tiap 3 bulan)."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pelunasan Coin Cadangan:" }),
								" Pemakaian Coin Cadangan dicatat pada ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "cadangan_terpakai"
								}),
								". Saat client mendapat Coin Reguler baru, sistem otomatis melunasi hutang cadangan terlebih dahulu (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "min(cadangan_terpakai, coin_reguler)"
								}),
								") dan mencatatnya di ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "coin_logs"
								}),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Aturan Per 3 Coin & Stop Hari Berikutnya:" }),
								" Setiap 3 coin yang dipakai menambah ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "+1 unit alokasi server"
								}),
								" (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "server_purchase_units"
								}),
								"). Jika saldo habis, ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "stop_next_day"
								}),
								" aktif dan transaksi baru diblokir mulai hari berikutnya (WIB) hingga saldo terisi."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pencegahan Klik Ganda & Order Gantung:" }),
								" Approval memakai row lock atomik ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "WHERE status = 'PENDING' FOR UPDATE"
								}),
								" dan order pending kedaluwarsa otomatis setelah 24 jam (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "EXPIRED"
								}),
								")."
							] })
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-5 w-5 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-slate-900",
						children: "4. Panduan Build Produksi Web & APK Android"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-700",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "flex items-center gap-1.5 font-bold text-slate-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4 text-blue-700" }), "Build Web & Obfuscation Produksi"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Konfigurasi ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "vite.config.ts"
								}),
								" sudah menonaktifkan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "sourcemap"
								}),
								", membuang ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "console/debugger"
								}),
								", serta mengacak nama berkas chunk (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "assets/[hash].js"
								}),
								") saat menjalankan:"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "rounded-lg bg-slate-900 p-3 font-mono text-[11px] text-slate-100",
								children: "npm run build"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Untuk hemat egress: Client hanya memanggil RPC saat halaman dibuka, tombol segarkan ditekan, atau transaksi dijalankan. Paket coin di-cache lokal dengan TTL 5 menit, dan QR Code dikompresi maksimal 300 KB." })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "flex items-center gap-1.5 font-bold text-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-4 w-4 text-red-600" }), "Konversi ke Android APK (Capacitor / WebView)"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "list-decimal space-y-1.5 pl-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Siapkan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: ".env.production"
									}),
									" berisi ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "VITE_SUPABASE_URL"
									}),
									" dan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "VITE_SUPABASE_ANON_KEY"
									}),
									" lalu jalankan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "npm run build"
									}),
									" agar folder ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "dist/"
									}),
									" terhubung langsung ke Supabase."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Bungkus ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "dist/"
									}),
									" menggunakan Capacitor (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "npx cap init && npx cap add android && npx cap sync"
									}),
									") dan build APK di Android Studio."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Tautan WhatsApp & QR:" }),
									" Tombol WhatsApp memakai ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "https://wa.me/..."
									}),
									" dengan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "target=\"_blank\""
									}),
									" agar Android Intent otomatis membuka aplikasi WhatsApp tanpa memicu layar blank."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Notifikasi & Pop-Up Order Masuk APK:" }),
									" Panel Admin otomatis menampilkan pop-up order masuk disertai nada peringatan, getar perangkat, API ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "Notification"
									}),
									", serta hook native ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "window.AndroidBridge.onNewCoinOrder(json)"
									}),
									", event DOM ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "coinserver:new-order"
									}),
									", dan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "Capacitor.Plugins.LocalNotifications"
									}),
									" untuk notifikasi tray Android APK."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Ikon Aplikasi Android & WebAPK:" }),
									" Ikon resmi ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Mahika Tech" }),
									" sudah tersedia dalam format PNG (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "pwa-192x192.png"
									}),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "pwa-512x512.png"
									}),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "pwa-maskable-512x512.png"
									}),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "apple-touch-icon.png"
									}),
									") dan terpasang di Web App Manifest untuk instalasi langsung di Android maupun dibundel ke Capacitor APK."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Penanganan Offline APK:" }),
									" Aplikasi dilengkapi ErrorBoundary, pendeteksi status jaringan (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "online/offline"
									}),
									"), serta try/catch pada penyimpanan lokal sehingga tidak akan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "force close" }),
									" saat sinyal terputus."
								] })
							]
						})]
					})]
				})]
			})
		]
	});
};
export { DocumentationView };
