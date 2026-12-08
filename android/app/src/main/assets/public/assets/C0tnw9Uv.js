import { V as createLucideIcon } from "./BtMyWCJs.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheck = createLucideIcon("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
// src/lib/wa.ts
/**
* Normalisasi format Nomor HP / WhatsApp ke standar tunggal `08xxxxxxxxxx`
* Menghapus spasi, tanda `+`, `-`, titik, dan mengonversi awalan `62` atau `8` menjadi `08`.
*/
function normalizeWhatsApp(raw) {
	if (!raw) return null;
	let digits = raw.replace(/[^0-9]/g, "");
	if (!digits) return null;
	if (digits.startsWith("62")) digits = "0" + digits.slice(2);
	else if (digits.startsWith("8")) digits = "0" + digits;
	if (!digits.startsWith("08") || digits.length < 10 || digits.length > 14) return null;
	return digits;
}
function formatWhatsAppDisplay(normalized) {
	if (!normalized) return "-";
	const clean = normalizeWhatsApp(normalized) || normalized;
	if (clean.startsWith("08") && clean.length >= 10) return `${clean.slice(0, 4)}-${clean.slice(4, 8)}-${clean.slice(8)}`;
	return clean;
}
/**
* Konversi 08xxxxxxxxxx -> 628xxxxxxxxxx khusus untuk tautan API https://wa.me/
*/
function toWaMeInternational(raw) {
	const norm = normalizeWhatsApp(raw);
	if (!norm) return "6281234567890";
	return "62" + norm.slice(1);
}
/**
* Bangun tautan eksternal WhatsApp `https://wa.me/...` yang aman untuk Web & APK WebView.
*/
function buildWhatsAppLink(targetWa, message) {
	return `https://wa.me/${toWaMeInternational(targetWa)}?text=${encodeURIComponent(message)}`;
}
/**
* Buka tautan WhatsApp dengan aman di browser Web maupun WebView Android APK
* tanpa menggunakan window.alert atau popup yang diblokir iframe.
*/
function openExternalWhatsApp(url) {
	if (!url.startsWith("https://wa.me/")) return;
	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.target = "_blank";
	anchor.rel = "noopener noreferrer";
	document.body.appendChild(anchor);
	anchor.click();
	document.body.removeChild(anchor);
}
function formatIDR(amount) {
	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency: "IDR",
		maximumFractionDigits: 0
	}).format(amount);
}
function formatJakartaDateTime(isoString) {
	if (!isoString) return "-";
	try {
		return new Intl.DateTimeFormat("id-ID", {
			timeZone: "Asia/Jakarta",
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		}).format(new Date(isoString)) + " WIB";
	} catch {
		return isoString;
	}
}
export { normalizeWhatsApp as a, formatWhatsAppDisplay as i, formatIDR as n, openExternalWhatsApp as o, formatJakartaDateTime as r, CircleCheck as s, buildWhatsAppLink as t };
