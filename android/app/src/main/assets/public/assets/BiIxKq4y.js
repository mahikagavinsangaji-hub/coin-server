const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/BGYnctMJ.js","assets/DEVQNbqY.js","assets/C8L5s1XW.js","assets/B6cHaVqD.js","assets/IU03mCrw.js","assets/B94sgsYO.js","assets/C-nO3EKH.js","assets/Dv40MIY4.js","assets/moVIroyW.js","assets/HzhJjcRS.js","assets/BKcIr9xN.js","assets/B3VmpTL1.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./IU03mCrw.js";
import { n as require_client, r as require_react, t as require_jsx_runtime } from "./C-nO3EKH.js";
import { _ as subscribeDatabaseDisconnected, a as getActiveSupabaseUrl, b as createLucideIcon, c as hydrateSupabaseConfigFromServer, d as isSupabaseReady, f as notifyDatabaseDisconnected, g as subscribeAppCacheClear, h as setCustomServerUrl, i as getActiveSupabaseAnonKey, l as isCapacitorNative, m as resolveApiUrl, n as clearAppCaches, o as getApiBaseUrl, p as recordAdminSessionTarget, r as completePendingCacheSweep, s as getSupabaseClient, t as APP_SIGNATURE, u as isDatabaseConnectionError, v as subscribeSupabaseConfigChange, y as Download } from "./B94sgsYO.js";
import { r as registerPlugin, t as Capacitor } from "./DEVQNbqY.js";
import { a as PresenceContext, c as LayoutGroupContext, i as isHTMLElement, n as usePresence, o as useIsomorphicLayoutEffect, r as MotionConfigContext, s as useConstant, t as motion } from "./HzhJjcRS.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRight = createLucideIcon("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Ban = createLucideIcon("ban", [["path", {
	d: "M4.929 4.929 19.07 19.071",
	key: "196cmz"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BellRing = createLucideIcon("bell-ring", [
	["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}],
	["path", {
		d: "M22 8c0-2.3-.8-4.3-2-6",
		key: "5bb3ad"
	}],
	["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}],
	["path", {
		d: "M4 2C2.8 3.7 2 5.7 2 8",
		key: "tap9e0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bell = createLucideIcon("bell", [["path", {
	d: "M10.268 21a2 2 0 0 0 3.464 0",
	key: "vwvbt9"
}], ["path", {
	d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
	key: "11g9vi"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookOpen = createLucideIcon("book-open", [["path", {
	d: "M12 7v14",
	key: "1akyts"
}], ["path", {
	d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
	key: "ruj8y"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CalendarDays = createLucideIcon("calendar-days", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M16 18h.01",
		key: "kzsmim"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChartColumn = createLucideIcon("chart-column", [
	["path", {
		d: "M3 3v16a2 2 0 0 0 2 2h16",
		key: "c24i48"
	}],
	["path", {
		d: "M18 17V9",
		key: "2bz60n"
	}],
	["path", {
		d: "M13 17V5",
		key: "1frdt8"
	}],
	["path", {
		d: "M8 17v-3",
		key: "17ska0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleAlert = createLucideIcon("circle-alert", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "8",
		y2: "12",
		key: "1pkeuh"
	}],
	["line", {
		x1: "12",
		x2: "12.01",
		y1: "16",
		y2: "16",
		key: "4dfq90"
	}]
]);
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
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleX = createLucideIcon("circle-x", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "m15 9-6 6",
		key: "1uzhvr"
	}],
	["path", {
		d: "m9 9 6 6",
		key: "z0biqf"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Clock = createLucideIcon("clock", [["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CodeXml = createLucideIcon("code-xml", [
	["path", {
		d: "m18 16 4-4-4-4",
		key: "1inbqp"
	}],
	["path", {
		d: "m6 8-4 4 4 4",
		key: "15zrgr"
	}],
	["path", {
		d: "m14.5 4-5 16",
		key: "e7oirm"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Coins = createLucideIcon("coins", [
	["circle", {
		cx: "8",
		cy: "8",
		r: "6",
		key: "3yglwk"
	}],
	["path", {
		d: "M18.09 10.37A6 6 0 1 1 10.34 18",
		key: "t5s6rm"
	}],
	["path", {
		d: "M7 6h1v4",
		key: "1obek4"
	}],
	["path", {
		d: "m16.71 13.88.7.71-2.82 2.82",
		key: "1rbuyh"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Copy = createLucideIcon("copy", [["rect", {
	width: "14",
	height: "14",
	x: "8",
	y: "8",
	rx: "2",
	ry: "2",
	key: "17jyea"
}], ["path", {
	d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
	key: "zix9uf"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var EyeOff = createLucideIcon("eye-off", [
	["path", {
		d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
		key: "ct8e1f"
	}],
	["path", {
		d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
		key: "151rxh"
	}],
	["path", {
		d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
		key: "13bj9a"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Eye = createLucideIcon("eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Globe = createLucideIcon("globe", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
		key: "13o1zl"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Infinity$1 = createLucideIcon("infinity", [["path", {
	d: "M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8",
	key: "18ogeb"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var KeyRound = createLucideIcon("key-round", [["path", {
	d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
	key: "1s6t7t"
}], ["circle", {
	cx: "16.5",
	cy: "7.5",
	r: ".5",
	fill: "currentColor",
	key: "w0ekpg"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutDashboard = createLucideIcon("layout-dashboard", [
	["rect", {
		width: "7",
		height: "9",
		x: "3",
		y: "3",
		rx: "1",
		key: "10lvy0"
	}],
	["rect", {
		width: "7",
		height: "5",
		x: "14",
		y: "3",
		rx: "1",
		key: "16une8"
	}],
	["rect", {
		width: "7",
		height: "9",
		x: "14",
		y: "12",
		rx: "1",
		key: "1hutg5"
	}],
	["rect", {
		width: "7",
		height: "5",
		x: "3",
		y: "16",
		rx: "1",
		key: "ldoo1y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Link2 = createLucideIcon("link-2", [
	["path", {
		d: "M9 17H7A5 5 0 0 1 7 7h2",
		key: "8i5ue5"
	}],
	["path", {
		d: "M15 7h2a5 5 0 1 1 0 10h-2",
		key: "1b9ql8"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "12",
		y2: "12",
		key: "1jonct"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LockOpen = createLucideIcon("lock-open", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 9.9-1",
	key: "1mm8w8"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Lock = createLucideIcon("lock", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 10 0v4",
	key: "fwvmzm"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LogOut = createLucideIcon("log-out", [
	["path", {
		d: "m16 17 5-5-5-5",
		key: "1bji2h"
	}],
	["path", {
		d: "M21 12H9",
		key: "dn1m92"
	}],
	["path", {
		d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
		key: "1uf3rs"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mail = createLucideIcon("mail", [["path", {
	d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
	key: "132q7q"
}], ["rect", {
	x: "2",
	y: "4",
	width: "20",
	height: "16",
	rx: "2",
	key: "izxlao"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Megaphone = createLucideIcon("megaphone", [
	["path", {
		d: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
		key: "q8bfy3"
	}],
	["path", {
		d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14",
		key: "1853fq"
	}],
	["path", {
		d: "M8 6v8",
		key: "15ugcq"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Menu = createLucideIcon("menu", [
	["path", {
		d: "M4 5h16",
		key: "1tepv9"
	}],
	["path", {
		d: "M4 12h16",
		key: "1lakjw"
	}],
	["path", {
		d: "M4 19h16",
		key: "1djgab"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageCircle = createLucideIcon("message-circle", [["path", {
	d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
	key: "1sd12s"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MonitorSmartphone = createLucideIcon("monitor-smartphone", [
	["path", {
		d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8",
		key: "10dyio"
	}],
	["path", {
		d: "M10 19v-3.96 3.15",
		key: "1irgej"
	}],
	["path", {
		d: "M7 19h5",
		key: "qswx4l"
	}],
	["rect", {
		width: "6",
		height: "10",
		x: "16",
		y: "12",
		rx: "2",
		key: "1egngj"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Package = createLucideIcon("package", [
	["path", {
		d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
		key: "1a0edw"
	}],
	["path", {
		d: "M12 22V12",
		key: "d0xqtd"
	}],
	["polyline", {
		points: "3.29 7 12 12 20.71 7",
		key: "ousv84"
	}],
	["path", {
		d: "m7.5 4.27 9 5.15",
		key: "1c824w"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pencil = createLucideIcon("pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Plus = createLucideIcon("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Power = createLucideIcon("power", [["path", {
	d: "M12 2v10",
	key: "mnfbl"
}], ["path", {
	d: "M18.4 6.6a9 9 0 1 1-12.77.04",
	key: "obofu9"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var QrCode = createLucideIcon("qr-code", [
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "3",
		rx: "1",
		key: "1tu5fj"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "16",
		y: "3",
		rx: "1",
		key: "1v8r4q"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "16",
		rx: "1",
		key: "1x03jg"
	}],
	["path", {
		d: "M21 16h-3a2 2 0 0 0-2 2v3",
		key: "177gqh"
	}],
	["path", {
		d: "M21 21v.01",
		key: "ents32"
	}],
	["path", {
		d: "M12 7v3a2 2 0 0 1-2 2H7",
		key: "8crl2c"
	}],
	["path", {
		d: "M3 12h.01",
		key: "nlz23k"
	}],
	["path", {
		d: "M12 3h.01",
		key: "n36tog"
	}],
	["path", {
		d: "M12 16v.01",
		key: "133mhm"
	}],
	["path", {
		d: "M16 12h1",
		key: "1slzba"
	}],
	["path", {
		d: "M21 12v.01",
		key: "1lwtk9"
	}],
	["path", {
		d: "M12 21v-1",
		key: "1880an"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RefreshCw = createLucideIcon("refresh-cw", [
	["path", {
		d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
		key: "v9h5vc"
	}],
	["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}],
	["path", {
		d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
		key: "3uifl3"
	}],
	["path", {
		d: "M8 16H3v5",
		key: "1cv678"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Search = createLucideIcon("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Settings = createLucideIcon("settings", [["path", {
	d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
	key: "1i5ecw"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldAlert = createLucideIcon("shield-alert", [
	["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}],
	["path", {
		d: "M12 8v4",
		key: "1got3b"
	}],
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldCheck = createLucideIcon("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShoppingBag = createLucideIcon("shopping-bag", [
	["path", {
		d: "M16 10a4 4 0 0 1-8 0",
		key: "1ltviw"
	}],
	["path", {
		d: "M3.103 6.034h17.794",
		key: "awc11p"
	}],
	["path", {
		d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
		key: "o988cm"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SlidersHorizontal = createLucideIcon("sliders-horizontal", [
	["path", {
		d: "M10 5H3",
		key: "1qgfaw"
	}],
	["path", {
		d: "M12 19H3",
		key: "yhmn1j"
	}],
	["path", {
		d: "M14 3v4",
		key: "1sua03"
	}],
	["path", {
		d: "M16 17v4",
		key: "1q0r14"
	}],
	["path", {
		d: "M21 12h-9",
		key: "1o4lsq"
	}],
	["path", {
		d: "M21 19h-5",
		key: "1rlt1p"
	}],
	["path", {
		d: "M21 5h-7",
		key: "1oszz2"
	}],
	["path", {
		d: "M8 10v4",
		key: "tgpxqk"
	}],
	["path", {
		d: "M8 12H3",
		key: "a7s4jb"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Smartphone = createLucideIcon("smartphone", [["rect", {
	width: "14",
	height: "20",
	x: "5",
	y: "2",
	rx: "2",
	ry: "2",
	key: "1yt0o3"
}], ["path", {
	d: "M12 18h.01",
	key: "mhygvu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trash2 = createLucideIcon("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TrendingUp = createLucideIcon("trending-up", [["path", {
	d: "M16 7h6v6",
	key: "box55l"
}], ["path", {
	d: "m22 7-8.5 8.5-5-5L2 17",
	key: "1t1m79"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TriangleAlert = createLucideIcon("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Upload = createLucideIcon("upload", [
	["path", {
		d: "M12 3v12",
		key: "1x0j5s"
	}],
	["path", {
		d: "m17 8-5-5-5 5",
		key: "7q97r8"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserPlus = createLucideIcon("user-plus", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["line", {
		x1: "19",
		x2: "19",
		y1: "8",
		y2: "14",
		key: "1bvyxn"
	}],
	["line", {
		x1: "22",
		x2: "16",
		y1: "11",
		y2: "11",
		key: "1shjgl"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Users = createLucideIcon("users", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["path", {
		d: "M16 3.128a4 4 0 0 1 0 7.744",
		key: "16gr8j"
	}],
	["path", {
		d: "M22 21v-2a4 4 0 0 0-3-3.87",
		key: "kshegd"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Volume2 = createLucideIcon("volume-2", [
	["path", {
		d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
		key: "uqj9uw"
	}],
	["path", {
		d: "M16 9a5 5 0 0 1 0 6",
		key: "1q6k2b"
	}],
	["path", {
		d: "M19.364 18.364a9 9 0 0 0 0-12.728",
		key: "ijwkga"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var VolumeX = createLucideIcon("volume-x", [
	["path", {
		d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
		key: "uqj9uw"
	}],
	["line", {
		x1: "22",
		x2: "16",
		y1: "9",
		y2: "15",
		key: "1ewh16"
	}],
	["line", {
		x1: "16",
		x2: "22",
		y1: "9",
		y2: "15",
		key: "5ykzw1"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var WifiOff = createLucideIcon("wifi-off", [
	["path", {
		d: "M12 20h.01",
		key: "zekei9"
	}],
	["path", {
		d: "M8.5 16.429a5 5 0 0 1 7 0",
		key: "1bycff"
	}],
	["path", {
		d: "M5 12.859a10 10 0 0 1 5.17-2.69",
		key: "1dl1wf"
	}],
	["path", {
		d: "M19 12.859a10 10 0 0 0-2.007-1.523",
		key: "4k23kn"
	}],
	["path", {
		d: "M2 8.82a15 15 0 0 1 4.177-2.643",
		key: "1grhjp"
	}],
	["path", {
		d: "M22 8.82a15 15 0 0 0-11.288-3.764",
		key: "z3jwby"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
// \0vite/preload-helper.js
var import_client = require_client();
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var failedCssLinks = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		delete seen[href];
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				const preloadedHrefSet = isCss ? preloadedHrefs.styles : preloadedHrefs.all;
				const failedCssLink = isCss ? failedCssLinks[dep.href] : void 0;
				if (!failedCssLink && preloadedHrefSet.has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				if (failedCssLink) delete failedCssLinks[dep.href];
				if (failedCssLink?.isConnected) failedCssLink.replaceWith(link);
				else document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") {
							failedCssLinks[dep.href] = link;
							rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						} else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// node_modules/@capacitor/app/dist/esm/index.js
var App$1 = registerPlugin("App", { web: () => __vitePreload(() => import("./BGYnctMJ.js").then((m) => new m.AppWeb()), __vite__mapDeps([0,1])) });
// node_modules/framer-motion/dist/es/utils/use-composed-ref.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* Taken from https://github.com/radix-ui/primitives/blob/main/packages/react/compose-refs/src/compose-refs.tsx
*/
/**
* Set a given ref to a given value
* This utility takes care of different types of refs: callback refs and RefObject(s)
*/
function setRef(ref, value) {
	if (typeof ref === "function") return ref(value);
	else if (ref !== null && ref !== void 0) ref.current = value;
}
/**
* A utility to compose multiple refs together
* Accepts callback refs and RefObject(s)
*/
function composeRefs(...refs) {
	return (node) => {
		let hasCleanup = false;
		const cleanups = refs.map((ref) => {
			const cleanup = setRef(ref, node);
			if (!hasCleanup && typeof cleanup === "function") hasCleanup = true;
			return cleanup;
		});
		if (hasCleanup) return () => {
			for (let i = 0; i < cleanups.length; i++) {
				const cleanup = cleanups[i];
				if (typeof cleanup === "function") cleanup();
				else setRef(refs[i], null);
			}
		};
	};
}
/**
* A custom hook that composes multiple refs
* Accepts callback refs and RefObject(s)
*/
function useComposedRefs(...refs) {
	return import_react.useCallback(composeRefs(...refs), refs);
}
// node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
var import_jsx_runtime = require_jsx_runtime();
/**
* Measurement functionality has to be within a separate component
* to leverage snapshot lifecycle.
*/
var PopChildMeasure = class extends import_react.Component {
	getSnapshotBeforeUpdate(prevProps) {
		const element = this.props.childRef.current;
		if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
			const parent = element.offsetParent;
			const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
			const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
			const computedStyle = getComputedStyle(element);
			const size = this.props.sizeRef.current;
			size.height = parseFloat(computedStyle.height);
			size.width = parseFloat(computedStyle.width);
			size.top = element.offsetTop;
			size.left = element.offsetLeft;
			size.right = parentWidth - size.width - size.left;
			size.bottom = parentHeight - size.height - size.top;
			size.direction = computedStyle.direction;
		}
		return null;
	}
	/**
	* Required with getSnapshotBeforeUpdate to stop React complaining.
	*/
	componentDidUpdate() {}
	render() {
		return this.props.children;
	}
};
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
	const id = (0, import_react.useId)();
	const ref = (0, import_react.useRef)(null);
	const size = (0, import_react.useRef)({
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		direction: "ltr"
	});
	const { nonce } = (0, import_react.useContext)(MotionConfigContext);
	const composedRef = useComposedRefs(ref, pop !== false ? children.props?.ref ?? children?.ref : void 0);
	/**
	* We create and inject a style block so we can apply this explicit
	* sizing in a non-destructive manner by just deleting the style block.
	*
	* We can't apply size via render as the measurement happens
	* in getSnapshotBeforeUpdate (post-render), likewise if we apply the
	* styles directly on the DOM node, we might be overwriting
	* styles set via the style prop.
	*/
	(0, import_react.useInsertionEffect)(() => {
		const { width, height, top, left, right, bottom, direction } = size.current;
		if (isPresent || pop === false || !ref.current || !width || !height) return;
		const isRTL = direction === "rtl";
		const x = anchorX === "left" ? isRTL ? `right: ${right}` : `left: ${left}` : isRTL ? `left: ${left}` : `right: ${right}`;
		const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
		ref.current.dataset.motionPopId = id;
		const style = document.createElement("style");
		if (nonce) style.nonce = nonce;
		const parent = root ?? document.head;
		parent.appendChild(style);
		if (style.sheet) style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
		return () => {
			ref.current?.removeAttribute("data-motion-pop-id");
			if (parent.contains(style)) parent.removeChild(style);
		};
	}, [isPresent]);
	return (0, import_jsx_runtime.jsx)(PopChildMeasure, {
		isPresent,
		childRef: ref,
		sizeRef: size,
		pop,
		children: pop === false ? children : import_react.cloneElement(children, { ref: composedRef })
	});
}
// node_modules/framer-motion/dist/es/components/AnimatePresence/PresenceChild.mjs
var PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
	const presenceChildren = useConstant(newChildrenMap);
	const id = (0, import_react.useId)();
	const isPresentRef = (0, import_react.useRef)(isPresent);
	const onExitCompleteRef = (0, import_react.useRef)(onExitComplete);
	useIsomorphicLayoutEffect(() => {
		isPresentRef.current = isPresent;
		onExitCompleteRef.current = onExitComplete;
	});
	let isReusedContext = true;
	let context = (0, import_react.useMemo)(() => {
		isReusedContext = false;
		return {
			id,
			initial,
			isPresent,
			custom,
			onExitComplete: (childId) => {
				presenceChildren.set(childId, true);
				for (const isComplete of presenceChildren.values()) if (!isComplete) return;
				onExitComplete && onExitComplete();
			},
			register: (childId) => {
				presenceChildren.set(childId, false);
				return () => {
					presenceChildren.delete(childId);
					!isPresentRef.current && !presenceChildren.size && onExitCompleteRef.current?.();
				};
			}
		};
	}, [
		isPresent,
		presenceChildren,
		onExitComplete
	]);
	/**
	* If the presence of a child affects the layout of the components around it,
	* we want to make a new context value to ensure they get re-rendered
	* so they can detect that layout change.
	*/
	if (presenceAffectsLayout && isReusedContext) context = { ...context };
	(0, import_react.useMemo)(() => {
		presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
	}, [isPresent]);
	/**
	* If there's no `motion` components to fire exit animations, we want to remove this
	* component immediately.
	*/
	import_react.useEffect(() => {
		!isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
	}, [isPresent]);
	children = (0, import_jsx_runtime.jsx)(PopChild, {
		pop: mode === "popLayout",
		isPresent,
		anchorX,
		anchorY,
		root,
		children
	});
	return (0, import_jsx_runtime.jsx)(PresenceContext.Provider, {
		value: context,
		children
	});
};
function newChildrenMap() {
	return /* @__PURE__ */ new Map();
}
// node_modules/framer-motion/dist/es/components/AnimatePresence/utils.mjs
var getChildKey = (child) => child.key || "";
function onlyElements(children) {
	const filtered = [];
	import_react.Children.forEach(children, (child) => {
		if ((0, import_react.isValidElement)(child)) filtered.push(child);
	});
	return filtered;
}
// node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs
/**
* `AnimatePresence` enables the animation of components that have been removed from the tree.
*
* When adding/removing more than a single child, every child **must** be given a unique `key` prop.
*
* Any `motion` components that have an `exit` property defined will animate out when removed from
* the tree.
*
* ```jsx
* import { motion, AnimatePresence } from 'framer-motion'
*
* export const Items = ({ items }) => (
*   <AnimatePresence>
*     {items.map(item => (
*       <motion.div
*         key={item.id}
*         initial={{ opacity: 0 }}
*         animate={{ opacity: 1 }}
*         exit={{ opacity: 0 }}
*       />
*     ))}
*   </AnimatePresence>
* )
* ```
*
* You can sequence exit animations throughout a tree using variants.
*
* If a child contains multiple `motion` components with `exit` props, it will only unmount the child
* once all `motion` components have finished animating out. Likewise, any components using
* `usePresence` all need to call `safeToRemove`.
*
* @public
*/
var AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
	const [isParentPresent, safeToRemove] = usePresence(propagate);
	/**
	* Filter any children that aren't ReactElements. We can only track components
	* between renders with a props.key.
	*/
	const presentChildren = (0, import_react.useMemo)(() => onlyElements(children), [children]);
	/**
	* Track the keys of the currently rendered children. This is used to
	* determine which children are exiting.
	*/
	const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
	/**
	* If `initial={false}` we only want to pass this to components in the first render.
	*/
	const isInitialRender = (0, import_react.useRef)(true);
	/**
	* A ref containing the currently present children. When all exit animations
	* are complete, we use this to re-render the component with the latest children
	* *committed* rather than the latest children *rendered*.
	*/
	const pendingPresentChildren = (0, import_react.useRef)(presentChildren);
	/**
	* Track which exiting children have finished animating out.
	*/
	const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
	/**
	* Track which components are currently processing exit to prevent duplicate processing.
	*/
	const exitingComponents = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	/**
	* Save children to render as React state. To ensure this component is concurrent-safe,
	* we check for exiting children via an effect.
	*/
	const [diffedChildren, setDiffedChildren] = (0, import_react.useState)(presentChildren);
	const [renderedChildren, setRenderedChildren] = (0, import_react.useState)(presentChildren);
	useIsomorphicLayoutEffect(() => {
		isInitialRender.current = false;
		pendingPresentChildren.current = presentChildren;
		/**
		* Update complete status of exiting children.
		*/
		for (let i = 0; i < renderedChildren.length; i++) {
			const key = getChildKey(renderedChildren[i]);
			if (!presentKeys.includes(key)) {
				if (exitComplete.get(key) !== true) exitComplete.set(key, false);
			} else {
				exitComplete.delete(key);
				exitingComponents.current.delete(key);
			}
		}
	}, [
		renderedChildren,
		presentKeys.length,
		presentKeys.join("-")
	]);
	const exitingChildren = [];
	if (presentChildren !== diffedChildren) {
		let nextChildren = [...presentChildren];
		/**
		* Loop through all the currently rendered components and decide which
		* are exiting.
		*/
		for (let i = 0; i < renderedChildren.length; i++) {
			const child = renderedChildren[i];
			const key = getChildKey(child);
			if (!presentKeys.includes(key)) {
				nextChildren.splice(i, 0, child);
				exitingChildren.push(child);
			}
		}
		/**
		* If we're in "wait" mode, and we have exiting children, we want to
		* only render these until they've all exited.
		*/
		if (mode === "wait" && exitingChildren.length) nextChildren = exitingChildren;
		setRenderedChildren(onlyElements(nextChildren));
		setDiffedChildren(presentChildren);
		/**
		* Early return to ensure once we've set state with the latest diffed
		* children, we can immediately re-render.
		*/
		return null;
	}
	/**
	* If we've been provided a forceRender function by the LayoutGroupContext,
	* we can use it to force a re-render amongst all surrounding components once
	* all components have finished animating out.
	*/
	const { forceRender } = (0, import_react.useContext)(LayoutGroupContext);
	return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: renderedChildren.map((child) => {
		const key = getChildKey(child);
		const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
		const onExit = () => {
			if (exitingComponents.current.has(key)) return;
			if (exitComplete.has(key)) {
				exitingComponents.current.add(key);
				exitComplete.set(key, true);
			} else return;
			let isEveryExitComplete = true;
			exitComplete.forEach((isExitComplete) => {
				if (!isExitComplete) isEveryExitComplete = false;
			});
			if (isEveryExitComplete) {
				forceRender?.();
				setRenderedChildren(pendingPresentChildren.current);
				propagate && safeToRemove?.();
				onExitComplete && onExitComplete();
			}
		};
		return (0, import_jsx_runtime.jsx)(PresenceChild, {
			isPresent,
			initial: !isInitialRender.current || initial ? void 0 : false,
			custom,
			presenceAffectsLayout,
			mode,
			root,
			onExitComplete: isPresent ? void 0 : onExit,
			anchorX,
			anchorY,
			children: child
		}, key);
	}) });
};
// src/lib/api.ts
var PACKAGES_CACHE_KEY = "cs_packages_cache_v3";
var PACKAGES_CACHE_TTL_MS = 3e5;
var DASHBOARD_CACHE_KEY = "cs_dashboard_cache_v3";
var DASHBOARD_CACHE_TTL_MS = 12e4;
var CLIENT_CLOUD_SNAPSHOT_KEY = "cs_client_cloud_snapshot_v1";
var CLIENT_SYNC_TICK_KEY = "cs_client_sync_tick_v1";
var CLIENT_SYNC_EVENT = "mahika:cloud-config-updated";
var CLIENT_SYNC_CHANNEL = "mahika_client_cloud_sync";
var SUPABASE_REALTIME_SYNC_CHANNEL = "mahika-client-sync";
var ADMIN_ORDER_EVENT = "mahika:new-admin-order";
var ADMIN_ORDER_CHANNEL = "mahika_admin_orders_channel";
var ADMIN_ORDER_TICK_KEY = "cs_admin_order_tick_v1";
var SUPABASE_ADMIN_ORDERS_CHANNEL = "mahika-admin-orders";
var LAST_PING_YMD_KEY = "cs_last_daily_ping_ymd_v1";
var LAST_PING_INFO_KEY = "cs_last_daily_ping_info_v1";
function readLocalCache(key) {
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed.expiresAt !== "number" || Date.now() > parsed.expiresAt) {
			localStorage.removeItem(key);
			return null;
		}
		return parsed.data;
	} catch {
		return null;
	}
}
function writeLocalCache(key, data, ttlMs) {
	try {
		const payload = {
			data,
			expiresAt: Date.now() + ttlMs
		};
		localStorage.setItem(key, JSON.stringify(payload));
	} catch {}
}
function invalidatePackagesCache() {
	try {
		localStorage.removeItem(PACKAGES_CACHE_KEY);
	} catch {}
}
function readClientCloudSnapshot() {
	try {
		const raw = localStorage.getItem(CLIENT_CLOUD_SNAPSHOT_KEY);
		if (!raw) return null;
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
function writeClientCloudSnapshot(patch) {
	const prev = readClientCloudSnapshot();
	const next = {
		packages: patch.packages ?? prev?.packages ?? [],
		payment_info: patch.payment_info !== void 0 ? patch.payment_info : prev?.payment_info ?? null,
		maintenance_mode: patch.maintenance_mode !== void 0 ? patch.maintenance_mode : prev?.maintenance_mode ?? false,
		config_updated_at: patch.config_updated_at ?? prev?.config_updated_at ?? "",
		synced_at: patch.synced_at ?? (/* @__PURE__ */ new Date()).toISOString()
	};
	try {
		localStorage.setItem(CLIENT_CLOUD_SNAPSHOT_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
var syncListeners = /* @__PURE__ */ new Set();
var sharedBroadcastChannel = null;
var sharedEventSource = null;
var sharedRealtimeChannel = null;
var sharedRealtimeClientRef = null;
var transportAttached = false;
function dispatchSyncToListeners(payload) {
	for (const listener of syncListeners) try {
		listener(payload);
	} catch {}
}
function parseSyncPayload(raw) {
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	if (raw && typeof raw === "object") {
		const obj = raw;
		if (obj.event && obj.reason) return {
			reason: obj.reason,
			event: obj.event,
			no_wa: obj.no_wa,
			order_code: obj.order_code,
			package_name: obj.package_name,
			package_type: obj.package_type,
			coin_amount: obj.coin_amount,
			duration_months: obj.duration_months,
			settled_cadangan: obj.settled_cadangan,
			total_coins: obj.total_coins,
			synced_at: obj.synced_at || nowIso
		};
	}
	return {
		reason: "config-updated",
		event: "CONFIG_UPDATED",
		synced_at: nowIso
	};
}
function ensureRealtimeSyncChannel() {
	const client = getSupabaseClient();
	if (!isSupabaseReady() || !client) return null;
	if (sharedRealtimeChannel && sharedRealtimeClientRef === client) return sharedRealtimeChannel;
	if (sharedRealtimeChannel && sharedRealtimeClientRef && sharedRealtimeClientRef !== client) {
		try {
			sharedRealtimeClientRef.removeChannel?.(sharedRealtimeChannel);
		} catch {}
		sharedRealtimeChannel = null;
	}
	try {
		const ch = client.channel(SUPABASE_REALTIME_SYNC_CHANNEL, { config: { broadcast: { self: false } } }).on("broadcast", { event: "sync" }, (msg) => {
			dispatchSyncToListeners(parseSyncPayload(msg.payload));
		}).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "coin_packages"
		}, () => {
			invalidatePackagesCache();
			dispatchSyncToListeners({
				reason: "packages-updated",
				event: "CONFIG_UPDATED",
				synced_at: (/* @__PURE__ */ new Date()).toISOString()
			});
		}).subscribe();
		sharedRealtimeChannel = ch;
		sharedRealtimeClientRef = client;
		return ch;
	} catch {
		return null;
	}
}
function attachSharedSyncTransports() {
	if (transportAttached || typeof window === "undefined") return;
	transportAttached = true;
	window.addEventListener(CLIENT_SYNC_EVENT, ((e) => {
		dispatchSyncToListeners(parseSyncPayload(e.detail));
	}));
	window.addEventListener("storage", (e) => {
		if (e.key === CLIENT_SYNC_TICK_KEY && e.newValue) try {
			dispatchSyncToListeners(parseSyncPayload(JSON.parse(e.newValue)));
			return;
		} catch {}
		if (e.key === CLIENT_SYNC_TICK_KEY || e.key === CLIENT_CLOUD_SNAPSHOT_KEY) dispatchSyncToListeners({
			reason: "config-updated",
			event: "CONFIG_UPDATED",
			synced_at: (/* @__PURE__ */ new Date()).toISOString()
		});
	});
	try {
		if (typeof BroadcastChannel !== "undefined") {
			sharedBroadcastChannel = new BroadcastChannel(CLIENT_SYNC_CHANNEL);
			sharedBroadcastChannel.onmessage = (msg) => {
				dispatchSyncToListeners(parseSyncPayload(msg.data));
			};
		}
	} catch {
		sharedBroadcastChannel = null;
	}
	if (isSupabaseReady() && getSupabaseClient()) ensureRealtimeSyncChannel();
	else if (typeof EventSource !== "undefined" && (!isCapacitorNative() || Boolean(getApiBaseUrl()))) try {
		sharedEventSource = new EventSource(resolveApiUrl("/api/events/client-sync"));
		sharedEventSource.addEventListener("client-sync", (evt) => {
			try {
				dispatchSyncToListeners(parseSyncPayload(JSON.parse(evt.data)));
			} catch {}
		});
	} catch {
		sharedEventSource = null;
	}
}
function broadcastClientCloudSync(reason = "config-updated", detail) {
	const payload = {
		reason,
		event: detail?.event ?? "CONFIG_UPDATED",
		no_wa: detail?.no_wa,
		order_code: detail?.order_code,
		package_name: detail?.package_name,
		package_type: detail?.package_type,
		coin_amount: detail?.coin_amount,
		duration_months: detail?.duration_months,
		settled_cadangan: detail?.settled_cadangan,
		total_coins: detail?.total_coins,
		synced_at: (/* @__PURE__ */ new Date()).toISOString()
	};
	try {
		localStorage.setItem(CLIENT_SYNC_TICK_KEY, JSON.stringify(payload));
	} catch {}
	try {
		if (typeof BroadcastChannel !== "undefined") {
			const ch = new BroadcastChannel(CLIENT_SYNC_CHANNEL);
			ch.postMessage(payload);
			ch.close();
		}
	} catch {}
	try {
		window.dispatchEvent(new CustomEvent(CLIENT_SYNC_EVENT, { detail: payload }));
	} catch {}
	const realtimeCh = ensureRealtimeSyncChannel();
	if (realtimeCh) realtimeCh.send({
		type: "broadcast",
		event: "sync",
		payload
	}).catch(() => {});
}
function subscribeClientCloudSync(onSync) {
	attachSharedSyncTransports();
	syncListeners.add(onSync);
	return () => {
		syncListeners.delete(onSync);
	};
}
var adminOrderListeners = /* @__PURE__ */ new Set();
var adminOrderBroadcastChannel = null;
var adminOrderEventSource = null;
var adminOrderRealtimeChannel = null;
var adminOrderRealtimeClientRef = null;
var adminOrderTransportAttached = false;
subscribeAppCacheClear(() => {
	invalidatePackagesCache();
	invalidateDashboardCache();
	try {
		localStorage.removeItem(LAST_PING_YMD_KEY);
		localStorage.removeItem(LAST_PING_INFO_KEY);
	} catch {}
});
subscribeSupabaseConfigChange(() => {
	invalidatePackagesCache();
	invalidateDashboardCache();
	try {
		localStorage.removeItem(LAST_PING_YMD_KEY);
		localStorage.removeItem(LAST_PING_INFO_KEY);
	} catch {}
	if (sharedRealtimeChannel && sharedRealtimeClientRef) try {
		sharedRealtimeClientRef.removeChannel?.(sharedRealtimeChannel);
	} catch {}
	sharedRealtimeChannel = null;
	sharedRealtimeClientRef = null;
	if (adminOrderRealtimeChannel && adminOrderRealtimeClientRef) try {
		adminOrderRealtimeClientRef.removeChannel?.(adminOrderRealtimeChannel);
	} catch {}
	adminOrderRealtimeChannel = null;
	adminOrderRealtimeClientRef = null;
	if (syncListeners.size > 0 && isSupabaseReady()) ensureRealtimeSyncChannel();
	if (adminOrderListeners.size > 0 && isSupabaseReady()) ensureAdminOrderRealtimeChannel();
});
function dispatchAdminOrderSignal(raw) {
	const signal = raw && typeof raw === "object" ? raw : {};
	for (const listener of adminOrderListeners) try {
		listener(signal);
	} catch {}
}
function ensureAdminOrderRealtimeChannel() {
	const client = getSupabaseClient();
	if (!isSupabaseReady() || !client) return null;
	if (adminOrderRealtimeChannel && adminOrderRealtimeClientRef === client) return adminOrderRealtimeChannel;
	if (adminOrderRealtimeChannel && adminOrderRealtimeClientRef && adminOrderRealtimeClientRef !== client) {
		try {
			adminOrderRealtimeClientRef.removeChannel?.(adminOrderRealtimeChannel);
		} catch {}
		adminOrderRealtimeChannel = null;
	}
	try {
		const ch = client.channel(SUPABASE_ADMIN_ORDERS_CHANNEL, { config: { broadcast: { self: true } } }).on("broadcast", { event: "new-order" }, (msg) => {
			dispatchAdminOrderSignal(msg.payload);
		}).on("postgres_changes", {
			event: "INSERT",
			schema: "public",
			table: "order_push_signals"
		}, (payload) => {
			dispatchAdminOrderSignal(payload.new);
		}).subscribe();
		adminOrderRealtimeChannel = ch;
		adminOrderRealtimeClientRef = client;
		return ch;
	} catch {
		return null;
	}
}
function attachAdminOrderTransports() {
	if (adminOrderTransportAttached || typeof window === "undefined") return;
	adminOrderTransportAttached = true;
	window.addEventListener(ADMIN_ORDER_EVENT, ((e) => {
		dispatchAdminOrderSignal(e.detail);
	}));
	window.addEventListener("storage", (e) => {
		if (e.key === ADMIN_ORDER_TICK_KEY && e.newValue) try {
			dispatchAdminOrderSignal(JSON.parse(e.newValue));
		} catch {
			dispatchAdminOrderSignal({});
		}
	});
	try {
		if (typeof BroadcastChannel !== "undefined") {
			adminOrderBroadcastChannel = new BroadcastChannel(ADMIN_ORDER_CHANNEL);
			adminOrderBroadcastChannel.onmessage = (msg) => {
				dispatchAdminOrderSignal(msg.data);
			};
		}
	} catch {
		adminOrderBroadcastChannel = null;
	}
	if (isSupabaseReady() && getSupabaseClient()) ensureAdminOrderRealtimeChannel();
	else if (typeof EventSource !== "undefined" && (!isCapacitorNative() || Boolean(getApiBaseUrl()))) try {
		adminOrderEventSource = new EventSource(resolveApiUrl("/api/events/admin-orders"));
		adminOrderEventSource.addEventListener("new-order", (evt) => {
			try {
				dispatchAdminOrderSignal(JSON.parse(evt.data));
			} catch {
				dispatchAdminOrderSignal({});
			}
		});
	} catch {
		adminOrderEventSource = null;
	}
}
function broadcastAdminNewOrder(signal) {
	const payload = {
		order_id: signal.order_id,
		order_code: signal.order_code,
		package_name: signal.package_name,
		amount_idr: signal.amount_idr,
		created_at: signal.created_at || (/* @__PURE__ */ new Date()).toISOString()
	};
	try {
		localStorage.setItem(ADMIN_ORDER_TICK_KEY, JSON.stringify(payload));
	} catch {}
	try {
		if (typeof BroadcastChannel !== "undefined") {
			const ch = new BroadcastChannel(ADMIN_ORDER_CHANNEL);
			ch.postMessage(payload);
			ch.close();
		}
	} catch {}
	try {
		window.dispatchEvent(new CustomEvent(ADMIN_ORDER_EVENT, { detail: payload }));
	} catch {}
	const realtimeCh = ensureAdminOrderRealtimeChannel();
	if (realtimeCh) realtimeCh.send({
		type: "broadcast",
		event: "new-order",
		payload
	}).catch(() => {});
}
function subscribeAdminNewOrders(onNewOrder) {
	attachAdminOrderTransports();
	adminOrderListeners.add(onNewOrder);
	return () => {
		adminOrderListeners.delete(onNewOrder);
	};
}
function invalidateDashboardCache() {
	try {
		sessionStorage.removeItem(DASHBOARD_CACHE_KEY);
	} catch {}
}
function readDashboardCache() {
	try {
		const raw = sessionStorage.getItem(DASHBOARD_CACHE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed.expiresAt !== "number" || Date.now() > parsed.expiresAt) {
			sessionStorage.removeItem(DASHBOARD_CACHE_KEY);
			return null;
		}
		return parsed.data;
	} catch {
		return null;
	}
}
function writeDashboardCache(data) {
	try {
		const payload = {
			data,
			expiresAt: Date.now() + DASHBOARD_CACHE_TTL_MS
		};
		sessionStorage.setItem(DASHBOARD_CACHE_KEY, JSON.stringify(payload));
	} catch {}
}
var ARRAY_RETURN_RPCS = /* @__PURE__ */ new Set(["rpc_public_get_packages", "rpc_client_get_logs"]);
function normalizeRpcResult(fnName, raw) {
	let value = raw;
	if (typeof value === "string") {
		const trimmed = value.trim();
		if (trimmed.startsWith("{") || trimmed.startsWith("[")) try {
			value = JSON.parse(trimmed);
		} catch {}
	}
	if (!ARRAY_RETURN_RPCS.has(fnName) && Array.isArray(value) && value.length === 1) value = value[0];
	return value;
}
function formatSupabaseRpcError(rawMessage) {
	const msg = rawMessage || "Gagal berkomunikasi dengan server Supabase.";
	const lower = msg.toLowerCase();
	if (lower.includes("failed to fetch") || lower.includes("networkerror") || lower.includes("load failed") || lower.includes("fetch failed")) return "SERVER_UNREACHABLE: Gagal terhubung ke server Supabase. Pastikan koneksi internet aktif dan proyek Supabase tidak sedang paused.";
	if (lower.includes("invalid api key") || lower.includes("jwt")) return "SUPABASE_CONFIG_ERROR: Kunci API Supabase pada build aplikasi tidak valid atau kedaluwarsa.";
	if (lower.includes("could not choose the best candidate function") || lower.includes("pgrst203")) return "SCHEMA_NOT_READY: Terdapat fungsi RPC ganda (overload) di Supabase. Jalankan ulang skrip supabase/schema.sql terbaru di SQL Editor Supabase.";
	if (lower.includes("could not find the function") || lower.includes("pgrst202")) return "SCHEMA_NOT_READY: Fungsi RPC atau parameter di Supabase belum diperbarui. Jalankan ulang skrip supabase/schema.sql di SQL Editor Supabase.";
	return msg;
}
async function callRpc(fnName, params = {}, adminToken) {
	if (!isSupabaseReady()) await hydrateSupabaseConfigFromServer(false);
	const client = getSupabaseClient();
	if (isSupabaseReady() && client) {
		const rpcParams = adminToken ? {
			...params,
			p_admin_token: adminToken
		} : params;
		try {
			const { data, error } = await client.rpc(fnName, rpcParams);
			if (error) {
				const formatted = formatSupabaseRpcError(error.message);
				if (isDatabaseConnectionError(formatted)) notifyDatabaseDisconnected(formatted);
				throw new Error(formatted);
			}
			return normalizeRpcResult(fnName, data);
		} catch (err) {
			const formatted = formatSupabaseRpcError(err instanceof Error ? err.message : "Gagal menghubungi server Supabase.");
			if (isDatabaseConnectionError(formatted)) notifyDatabaseDisconnected(formatted);
			throw new Error(formatted);
		}
	}
	if (isCapacitorNative() && !getApiBaseUrl()) {
		const unconfMsg = "APK_BACKEND_UNCONFIGURED: Belum terhubung ke Supabase. Hubungkan proyek Supabase melalui halaman Hubungkan dengan Supabase.";
		notifyDatabaseDisconnected(unconfMsg);
		throw new Error(unconfMsg);
	}
	const headers = { "Content-Type": "application/json" };
	if (adminToken) headers["Authorization"] = `Bearer ${adminToken}`;
	const controller = new AbortController();
	const timeoutId = window.setTimeout(() => controller.abort(), 3e4);
	let response;
	try {
		response = await fetch(resolveApiUrl(`/api/rpc/${encodeURIComponent(fnName)}`), {
			method: "POST",
			headers,
			body: JSON.stringify(params),
			signal: controller.signal
		});
	} catch (err) {
		if (err instanceof DOMException && err.name === "AbortError") {
			const msg = "TIMEOUT_NETWORK: Waktu tunggu koneksi server habis. Periksa kestabilan internet Anda.";
			notifyDatabaseDisconnected(msg);
			throw new Error(msg);
		}
		const msg = "OFFLINE_NETWORK: Koneksi ke server gagal. Pastikan server aktif dan internet tersambung.";
		notifyDatabaseDisconnected(msg);
		throw new Error(msg);
	} finally {
		window.clearTimeout(timeoutId);
	}
	if (response.status === 413) throw new Error("PAYLOAD_TOO_LARGE: Ukuran gambar QR/Poster melebihi batas pengiriman server. Silakan pilih gambar yang lebih kecil.");
	const rawText = await response.text().catch(() => "");
	const contentType = (response.headers.get("content-type") || "").toLowerCase();
	const trimmed = rawText.trim();
	if (trimmed.startsWith("<") || !contentType.includes("application/json") && !trimmed.startsWith("{") && !trimmed.startsWith("[")) {
		const msg = "SERVER_INVALID_RESPONSE: Server mengembalikan halaman web (HTML), bukan API JSON. Pastikan APK terhubung ke Supabase atau URL server Coin Server yang benar.";
		notifyDatabaseDisconnected(msg);
		throw new Error(msg);
	}
	let payload = null;
	try {
		payload = trimmed ? JSON.parse(trimmed) : {};
	} catch {
		const msg = "SERVER_INVALID_RESPONSE: Format JSON respons server tidak valid.";
		notifyDatabaseDisconnected(msg);
		throw new Error(msg);
	}
	if (!response.ok) {
		const msg = (payload && typeof payload === "object" ? payload : {}).error || `Permintaan server gagal (${response.status})`;
		if (isDatabaseConnectionError(msg) || response.status >= 502) notifyDatabaseDisconnected(msg);
		throw new Error(msg);
	}
	return normalizeRpcResult(fnName, payload);
}
async function pingServerKeepalive() {
	const checkedAt = (/* @__PURE__ */ new Date()).toISOString();
	if (!isSupabaseReady()) await hydrateSupabaseConfigFromServer(false);
	const client = getSupabaseClient();
	if (isSupabaseReady() && client) try {
		const { data, error } = await client.rpc("rpc_keepalive_ping");
		if (!error && data && typeof data === "object") {
			const res = data;
			return {
				ok: true,
				mode: "supabase",
				server_time_jakarta: res.server_time_jakarta || "",
				detail: `Terhubung ke Cloud Supabase (${res.active_packages ?? 0} paket aktif).`,
				checked_at: checkedAt
			};
		}
		if (error && !isMissingRpcError(error)) return {
			ok: false,
			mode: "supabase",
			server_time_jakarta: "",
			detail: formatSupabaseRpcError(error.message),
			checked_at: checkedAt
		};
		const { error: fallbackErr } = await client.from("coin_packages").select("id").eq("is_active", true).limit(1);
		if (fallbackErr) return {
			ok: false,
			mode: "supabase",
			server_time_jakarta: "",
			detail: formatSupabaseRpcError(fallbackErr.message),
			checked_at: checkedAt
		};
		return {
			ok: true,
			mode: "supabase",
			server_time_jakarta: getJakartaYmdParts().ymd,
			detail: "Terhubung ke Cloud Supabase (tabel coin_packages aktif).",
			checked_at: checkedAt
		};
	} catch (err) {
		return {
			ok: false,
			mode: "supabase",
			server_time_jakarta: "",
			detail: formatSupabaseRpcError(err instanceof Error ? err.message : "Gagal menghubungi Supabase."),
			checked_at: checkedAt
		};
	}
	if (isCapacitorNative() && !getApiBaseUrl()) return {
		ok: false,
		mode: "unconfigured",
		server_time_jakarta: "",
		detail: "Belum terhubung ke Supabase. Masukkan Email & Token Akun Supabase pada halaman koneksi.",
		checked_at: checkedAt
	};
	const controller = new AbortController();
	const tid = window.setTimeout(() => controller.abort(), 1e4);
	try {
		const res = await fetch(resolveApiUrl("/api/health"), {
			method: "GET",
			signal: controller.signal
		});
		const trimmed = (await res.text().catch(() => "")).trim();
		if (!res.ok || trimmed.startsWith("<") || !trimmed.startsWith("{")) return {
			ok: false,
			mode: "sandbox",
			server_time_jakarta: "",
			detail: "Endpoint /api/health tidak merespons JSON yang valid.",
			checked_at: checkedAt
		};
		const json = JSON.parse(trimmed);
		return {
			ok: Boolean(json.ok),
			mode: "sandbox",
			server_time_jakarta: json.server_time_jakarta || "",
			detail: json.ok ? `Server aktif (${json.mode === "supabase-configured" ? "Terhubung Supabase" : "Mode Server Express"}).` : "Server melaporkan status tidak siap.",
			checked_at: checkedAt
		};
	} catch {
		return {
			ok: false,
			mode: "sandbox",
			server_time_jakarta: "",
			detail: "Server tidak terjangkau. Periksa koneksi internet atau alamat server.",
			checked_at: checkedAt
		};
	} finally {
		window.clearTimeout(tid);
	}
}
function getLastKeepalivePingInfo() {
	try {
		const raw = localStorage.getItem(LAST_PING_INFO_KEY);
		if (!raw) return null;
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
async function ensureDailyKeepalivePing(force = false) {
	if (typeof window === "undefined") return null;
	if (typeof navigator !== "undefined" && !navigator.onLine) return null;
	const { ymd: todayJakarta } = getJakartaYmdParts();
	try {
		const lastYmd = localStorage.getItem(LAST_PING_YMD_KEY);
		if (!force && lastYmd === todayJakarta) return getLastKeepalivePingInfo();
	} catch {}
	const result = await pingServerKeepalive();
	if (result.ok) try {
		localStorage.setItem(LAST_PING_YMD_KEY, todayJakarta);
		localStorage.setItem(LAST_PING_INFO_KEY, JSON.stringify(result));
	} catch {}
	return result;
}
async function fetchActivePackages(forceRefresh = false) {
	if (!forceRefresh) {
		const cached = readLocalCache(PACKAGES_CACHE_KEY);
		if (cached && cached.length > 0) return cached;
	}
	if (!isSupabaseReady()) await hydrateSupabaseConfigFromServer(false);
	const client = getSupabaseClient();
	let pkgs;
	if (isSupabaseReady() && client) try {
		const { data, error } = await client.from("coin_packages").select("id, name, package_type, coin_amount, duration_months, price_idr, service_fee_percent, tax_percent, discount_percent, promo_active, promo_poster_url, promo_interval_minutes, description, qr_code_url, is_active, sort_order").eq("is_active", true).order("sort_order", { ascending: true });
		if (error) {
			const formatted = formatSupabaseRpcError(error.message);
			if (isDatabaseConnectionError(formatted)) notifyDatabaseDisconnected(formatted);
			throw new Error(formatted);
		}
		pkgs = data || [];
	} catch (err) {
		const formatted = formatSupabaseRpcError(err instanceof Error ? err.message : "Gagal memuat paket dari Supabase.");
		if (isDatabaseConnectionError(formatted)) notifyDatabaseDisconnected(formatted);
		throw new Error(formatted);
	}
	else pkgs = await callRpc("rpc_public_get_packages");
	const list = Array.isArray(pkgs) ? pkgs : [];
	writeLocalCache(PACKAGES_CACHE_KEY, list, PACKAGES_CACHE_TTL_MS);
	writeClientCloudSnapshot({
		packages: list,
		synced_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	return list;
}
function normalizeClientEmail(raw) {
	const clean = (raw || "").trim().toLowerCase();
	if (!clean) return "";
	if (clean.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return null;
	return clean;
}
async function getClientStatus(noWa, clientEmail = "", overrideSignature) {
	const cleanEmail = (clientEmail || "").trim().toLowerCase();
	const baseParams = {
		p_no_wa: noWa,
		p_app_signature: overrideSignature ?? "CS-WEB-APK-2026-SIG"
	};
	let raw;
	try {
		raw = await callRpc("rpc_client_get_status", {
			...baseParams,
			p_email: cleanEmail
		});
	} catch (err) {
		if (!isMissingRpcError(err)) throw err;
		raw = await callRpc("rpc_client_get_status", baseParams);
	}
	if (!raw || !raw.client) throw new Error("Respons status akun dari server tidak lengkap. Coba muat ulang.");
	const res = {
		client: raw.client,
		payment_info: raw.payment_info || {
			admin_wa: "081234567890",
			bank_name: "-",
			bank_account_no: "-",
			bank_account_name: "-",
			qr_code_url: "",
			default_free_coins: 300,
			default_cadangan_coins: 100
		},
		recent_orders: Array.isArray(raw.recent_orders) ? raw.recent_orders : [],
		server_time_jakarta: raw.server_time_jakarta || "",
		maintenance_mode: Boolean(raw.maintenance_mode ?? raw.client.maintenance_mode)
	};
	const prevSnapshot = readClientCloudSnapshot();
	const nextVersion = res.payment_info?.config_updated_at || "";
	if (nextVersion && prevSnapshot?.config_updated_at && nextVersion !== prevSnapshot.config_updated_at) invalidatePackagesCache();
	writeClientCloudSnapshot({
		payment_info: res.payment_info,
		maintenance_mode: Boolean(res.maintenance_mode ?? res.client?.maintenance_mode),
		config_updated_at: nextVersion || prevSnapshot?.config_updated_at || "",
		synced_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	return res;
}
async function consumeClientCoins(noWa, actionType, refCode = "", clientEmail = "", overrideSignature) {
	const cleanEmail = (clientEmail || "").trim().toLowerCase();
	const baseParams = {
		p_no_wa: noWa,
		p_action_type: actionType,
		p_ref_code: refCode,
		p_app_signature: overrideSignature ?? "CS-WEB-APK-2026-SIG"
	};
	try {
		return await callRpc("rpc_client_consume_coins", {
			...baseParams,
			p_email: cleanEmail
		});
	} catch (err) {
		if (!isMissingRpcError(err)) throw err;
		return callRpc("rpc_client_consume_coins", baseParams);
	}
}
async function createClientOrder(noWa, packageId, clientEmail = "", overrideSignature) {
	const cleanEmail = (clientEmail || "").trim().toLowerCase();
	const baseParams = {
		p_no_wa: noWa,
		p_package_id: packageId,
		p_app_signature: overrideSignature ?? "CS-WEB-APK-2026-SIG"
	};
	let res;
	try {
		res = await callRpc("rpc_client_create_order", {
			...baseParams,
			p_email: cleanEmail
		});
	} catch (err) {
		if (!isMissingRpcError(err)) throw err;
		res = await callRpc("rpc_client_create_order", baseParams);
	}
	if (res?.order) broadcastAdminNewOrder({
		order_id: res.order.id,
		order_code: res.order.order_code,
		package_name: res.order.package_name,
		amount_idr: res.order.amount_idr,
		created_at: res.order.created_at
	});
	return res;
}
async function getClientLogs(noWa, limit = 20, offset = 0, clientEmail = "", overrideSignature) {
	const cleanEmail = (clientEmail || "").trim().toLowerCase();
	const baseParams = {
		p_no_wa: noWa,
		p_limit: limit,
		p_offset: offset,
		p_app_signature: overrideSignature ?? "CS-WEB-APK-2026-SIG"
	};
	let rows;
	try {
		rows = await callRpc("rpc_client_get_logs", {
			...baseParams,
			p_email: cleanEmail
		});
	} catch (err) {
		if (!isMissingRpcError(err)) throw err;
		rows = await callRpc("rpc_client_get_logs", baseParams);
	}
	return Array.isArray(rows) ? rows : [];
}
async function adminLogin(username, password) {
	const session = await callRpc("rpc_admin_login", {
		p_username: username,
		p_password: password
	});
	if (!session || typeof session.token !== "string" || session.token.length < 16) throw new Error("Respons login server tidak valid. Pastikan koneksi ke server backend atau Supabase aktif.");
	return {
		token: session.token,
		username: typeof session.username === "string" && session.username ? session.username : username,
		expires_at: typeof session.expires_at === "string" ? session.expires_at : ""
	};
}
var DEFAULT_SERVER_SETTINGS = {
	server_code: "SRV-CSH-2026-MAIN",
	admin_wa: "081234567890",
	bank_name: "BCA",
	bank_account_no: "-",
	bank_account_name: "Mahika Tech",
	qr_code_url: "",
	default_free_coins: 300,
	default_cadangan_coins: 100,
	maintenance_mode: false,
	block_unauthorized_client: false,
	client_app_signature: APP_SIGNATURE
};
async function adminGetOverview(token) {
	const raw = await callRpc("rpc_admin_get_overview", {}, token);
	return {
		pending_count: Number(raw?.pending_count || 0),
		total_server_purchase_units: Number(raw?.total_server_purchase_units || 0),
		settings: {
			...DEFAULT_SERVER_SETTINGS,
			...raw?.settings || {}
		},
		packages: Array.isArray(raw?.packages) ? raw.packages : [],
		clients: Array.isArray(raw?.clients) ? raw.clients : []
	};
}
function getJakartaYmdParts(dateInput = /* @__PURE__ */ new Date()) {
	const dateObj = dateInput instanceof Date ? dateInput : new Date(dateInput);
	const safeDate = Number.isNaN(dateObj.getTime()) ? /* @__PURE__ */ new Date() : dateObj;
	try {
		const parts = new Intl.DateTimeFormat("en-US", {
			timeZone: "Asia/Jakarta",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).formatToParts(safeDate);
		const year = parts.find((p) => p.type === "year")?.value;
		const month = parts.find((p) => p.type === "month")?.value;
		const day = parts.find((p) => p.type === "day")?.value;
		if (year && month && day) return {
			ymd: `${year}-${month}-${day}`,
			ym: `${year}-${month}`
		};
	} catch {}
	const ymd = new Date(safeDate.getTime() + 252e5).toISOString().slice(0, 10);
	return {
		ymd,
		ym: ymd.slice(0, 7)
	};
}
function buildOrderChartBuckets(orders) {
	const safeOrders = Array.isArray(orders) ? orders : [];
	const MONTH_NAMES = [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"Mei",
		"Jun",
		"Jul",
		"Agu",
		"Sep",
		"Okt",
		"Nov",
		"Des"
	];
	const { ymd: todayJakarta } = getJakartaYmdParts();
	const [ty, tm, td] = todayJakarta.split("-").map(Number);
	const todayUtcDate = new Date(Date.UTC(ty || 2026, (tm || 1) - 1, td || 1));
	const dow = todayUtcDate.getUTCDay();
	const diffToMonday = dow === 0 ? 6 : dow - 1;
	const curWeekStart = /* @__PURE__ */ new Date(todayUtcDate.getTime() - diffToMonday * 864e5);
	const fmtDdMon = (d) => `${String(d.getUTCDate()).padStart(2, "0")} ${MONTH_NAMES[d.getUTCMonth()]}`;
	const weekly_orders = [];
	for (let i = 7; i >= 0; i--) {
		const wStart = /* @__PURE__ */ new Date(curWeekStart.getTime() - i * 7 * 864e5);
		const wEnd = new Date(wStart.getTime() + 5184e5);
		const wStartStr = wStart.toISOString().slice(0, 10);
		const wEndExclStr = new Date(wStart.getTime() + 6048e5).toISOString().slice(0, 10);
		const matching = safeOrders.filter((o) => {
			const ordYmd = getJakartaYmdParts(o?.created_at || /* @__PURE__ */ new Date()).ymd;
			return ordYmd >= wStartStr && ordYmd < wEndExclStr;
		});
		weekly_orders.push({
			key: wStartStr,
			label: fmtDdMon(wStart),
			range_label: `${fmtDdMon(wStart)} - ${fmtDdMon(wEnd)}`,
			total: matching.length,
			approved: matching.filter((o) => o.status === "APPROVED").length,
			pending: matching.filter((o) => o.status === "PENDING").length,
			other: matching.filter((o) => o.status === "REJECTED" || o.status === "EXPIRED").length,
			revenue_idr: matching.filter((o) => o.status === "APPROVED").reduce((acc, o) => acc + (Number(o.amount_idr) || 0), 0)
		});
	}
	const monthly_orders = [];
	for (let i = 5; i >= 0; i--) {
		const mDate = new Date(Date.UTC(ty || 2026, (tm || 1) - 1 - i, 1));
		const mKey = `${mDate.getUTCFullYear()}-${String(mDate.getUTCMonth() + 1).padStart(2, "0")}`;
		const matching = safeOrders.filter((o) => getJakartaYmdParts(o?.created_at || /* @__PURE__ */ new Date()).ym === mKey);
		const shortYear = String(mDate.getUTCFullYear()).slice(-2);
		monthly_orders.push({
			key: mKey,
			label: `${MONTH_NAMES[mDate.getUTCMonth()]} ${shortYear}`,
			range_label: `${MONTH_NAMES[mDate.getUTCMonth()]} ${mDate.getUTCFullYear()}`,
			total: matching.length,
			approved: matching.filter((o) => o.status === "APPROVED").length,
			pending: matching.filter((o) => o.status === "PENDING").length,
			other: matching.filter((o) => o.status === "REJECTED" || o.status === "EXPIRED").length,
			revenue_idr: matching.filter((o) => o.status === "APPROVED").reduce((acc, o) => acc + (Number(o.amount_idr) || 0), 0)
		});
	}
	return {
		weekly_orders,
		monthly_orders
	};
}
function normalizeDashboardResponse(raw) {
	const obj = raw && typeof raw === "object" ? raw : {};
	const clients = Array.isArray(obj.clients) ? obj.clients : [];
	const recentOrders = Array.isArray(obj.recent_orders) ? obj.recent_orders : [];
	const fallbackBuckets = buildOrderChartBuckets(recentOrders);
	const weeklyOrders = Array.isArray(obj.weekly_orders) && obj.weekly_orders.length > 0 ? obj.weekly_orders : fallbackBuckets.weekly_orders;
	const monthlyOrders = Array.isArray(obj.monthly_orders) && obj.monthly_orders.length > 0 ? obj.monthly_orders : fallbackBuckets.monthly_orders;
	const rawStats = obj.stats && typeof obj.stats === "object" ? obj.stats : {};
	const approvedOrders = recentOrders.filter((o) => o.status === "APPROVED");
	return {
		stats: {
			total_customers: Number(rawStats.total_customers ?? clients.length ?? 0),
			active_customers: Number(rawStats.active_customers ?? clients.filter((c) => !c.is_blocked && !c.stop_next_day).length ?? 0),
			active_unlimited: Number(rawStats.active_unlimited ?? 0),
			low_coin_count: Number(rawStats.low_coin_count ?? 0),
			blocked_or_stopped_count: Number(rawStats.blocked_or_stopped_count ?? 0),
			pending_orders_count: Number(rawStats.pending_orders_count ?? recentOrders.filter((o) => o.status === "PENDING").length ?? 0),
			approved_orders_count: Number(rawStats.approved_orders_count ?? approvedOrders.length ?? 0),
			approved_revenue_idr: Number(rawStats.approved_revenue_idr ?? approvedOrders.reduce((acc, o) => acc + (Number(o.amount_idr) || 0), 0)),
			total_server_units: Number(rawStats.total_server_units ?? 0)
		},
		weekly_orders: weeklyOrders,
		monthly_orders: monthlyOrders,
		clients,
		recent_orders: recentOrders
	};
}
async function buildDashboardFromLegacyRpcs(token) {
	const [custRes, ordRes] = await Promise.all([adminGetCustomers(token, "", "ALL", 30, 0), adminGetOrders(token, "ALL", 50, 0)]);
	const allClients = Array.isArray(custRes?.customers) ? custRes.customers : [];
	const custStats = custRes?.stats;
	const allOrders = Array.isArray(ordRes?.orders) ? ordRes.orders : [];
	const pendingCount = Number(ordRes?.pending_count || 0);
	const nowMs = Date.now();
	const blockedOrStoppedCount = allClients.filter((c) => c.is_blocked || c.stop_next_day).length;
	const activeCustomersCount = Math.max(0, (custStats?.total_customers ?? allClients.length) - blockedOrStoppedCount);
	const activeUnlimitedCount = custStats?.active_unlimited ?? allClients.filter((c) => c.unlimited_until && new Date(c.unlimited_until).getTime() > nowMs).length;
	const lowCoinCount = custStats?.low_coin_count ?? allClients.filter((c) => {
		return !(c.unlimited_until && new Date(c.unlimited_until).getTime() > nowMs) && c.coin_free + c.coin_reguler + c.coin_cadangan <= 15;
	}).length;
	const approvedOrders = allOrders.filter((o) => o.status === "APPROVED");
	const approvedRevenueIdr = approvedOrders.reduce((acc, o) => acc + (Number(o.amount_idr) || 0), 0);
	const { weekly_orders, monthly_orders } = buildOrderChartBuckets(allOrders);
	return {
		stats: {
			total_customers: custStats?.total_customers ?? allClients.length,
			active_customers: activeCustomersCount,
			active_unlimited: activeUnlimitedCount,
			low_coin_count: lowCoinCount,
			blocked_or_stopped_count: blockedOrStoppedCount,
			pending_orders_count: pendingCount,
			approved_orders_count: approvedOrders.length,
			approved_revenue_idr: approvedRevenueIdr,
			total_server_units: custStats?.total_server_units ?? allClients.reduce((acc, c) => acc + (c.server_purchase_units || 0), 0)
		},
		weekly_orders,
		monthly_orders,
		clients: allClients,
		recent_orders: allOrders
	};
}
function isMissingRpcError(err) {
	const msg = err instanceof Error ? err.message : "";
	const lower = msg.toLowerCase();
	return msg.includes("schema cache") || lower.includes("could not find the function") || lower.includes("could not choose the best candidate function") || msg.includes("PGRST202") || msg.includes("PGRST203") || msg.includes("SCHEMA_NOT_READY") || msg.includes("42883") || msg.includes("RPC tidak dikenal");
}
async function adminGetDashboard(token, forceRefresh = false) {
	if (!forceRefresh) {
		const cached = readDashboardCache();
		if (cached && cached.stats && Array.isArray(cached.weekly_orders) && Array.isArray(cached.monthly_orders)) return normalizeDashboardResponse(cached);
	}
	let rawResult;
	try {
		rawResult = await callRpc("rpc_admin_get_dashboard", { p_include_lists: false }, token);
	} catch (err) {
		if ((err instanceof Error ? err.message : "").includes("UNAUTHORIZED_ADMIN_SESSION")) throw err;
		if (isMissingRpcError(err)) try {
			rawResult = await callRpc("rpc_admin_get_dashboard", {}, token);
		} catch (err2) {
			if ((err2 instanceof Error ? err2.message : "").includes("UNAUTHORIZED_ADMIN_SESSION")) throw err2;
			rawResult = await buildDashboardFromLegacyRpcs(token);
		}
		else rawResult = await buildDashboardFromLegacyRpcs(token);
	}
	const normalized = normalizeDashboardResponse(rawResult);
	writeDashboardCache(normalized);
	return normalized;
}
async function adminGetDashboardMetricItems(token, metric, preloadedClients = [], preloadedOrders = []) {
	if (metric === "pending_orders" || metric === "approved_orders") {
		if (preloadedOrders.length > 0) return {
			clients: [],
			orders: preloadedOrders
		};
		const res = await adminGetOrders(token, metric === "pending_orders" ? "PENDING" : "APPROVED", 30, 0);
		return {
			clients: [],
			orders: Array.isArray(res?.orders) ? res.orders : []
		};
	}
	if (preloadedClients.length > 0) return {
		clients: preloadedClients,
		orders: []
	};
	let filter = "ALL";
	if (metric === "active_customers") filter = "ACTIVE";
	else if (metric === "active_unlimited") filter = "UNLIMITED";
	else if (metric === "low_coin") filter = "LOW_COIN";
	const res = await adminGetCustomers(token, "", filter, 30, 0);
	return {
		clients: Array.isArray(res?.customers) ? res.customers : [],
		orders: []
	};
}
async function adminGetOrders(token, status = "ALL", limit = 20, offset = 0) {
	const raw = await callRpc("rpc_admin_get_orders", {
		p_status: status,
		p_limit: limit,
		p_offset: offset
	}, token);
	return {
		pending_count: Number(raw?.pending_count || 0),
		orders: Array.isArray(raw?.orders) ? raw.orders : []
	};
}
async function adminApproveOrder(token, orderId) {
	invalidateDashboardCache();
	const res = await callRpc("rpc_admin_approve_order", { p_order_id: orderId }, token);
	broadcastClientCloudSync("order-approved", {
		event: "ORDER_APPROVED",
		no_wa: res.no_wa,
		order_code: res.order_code,
		package_name: res.package_name,
		package_type: res.package_type,
		coin_amount: res.coin_amount,
		duration_months: res.duration_months,
		settled_cadangan: res.settled_cadangan,
		total_coins: res.total_coins
	});
	return res;
}
async function adminRejectOrder(token, orderId, notes = "") {
	invalidateDashboardCache();
	return callRpc("rpc_admin_reject_order", {
		p_order_id: orderId,
		p_notes: notes
	}, token);
}
async function adminExpireStaleOrders(token) {
	invalidateDashboardCache();
	return callRpc("rpc_admin_expire_stale_orders", {}, token);
}
async function adminToggleKillSwitch(token, maintenanceMode, blockUnauthorizedClient) {
	const res = await callRpc("rpc_admin_toggle_kill_switch", {
		p_maintenance_mode: maintenanceMode,
		p_block_unauthorized_client: blockUnauthorizedClient
	}, token);
	writeClientCloudSnapshot({
		maintenance_mode: res.maintenance_mode,
		synced_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	broadcastClientCloudSync("kill-switch-updated");
	return res;
}
async function adminSetClientAccess(token, noWa, isBlocked, reason = "") {
	invalidateDashboardCache();
	const res = await callRpc("rpc_admin_set_client_access", {
		p_no_wa: noWa,
		p_is_blocked: isBlocked,
		p_block_reason: reason
	}, token);
	broadcastClientCloudSync("client-access-updated", {
		event: "BALANCE_UPDATED",
		no_wa: res.no_wa || noWa
	});
	return res;
}
async function adminUpdateSettings(token, settings) {
	invalidatePackagesCache();
	const baseParams = {
		p_admin_wa: settings.admin_wa,
		p_bank_name: settings.bank_name,
		p_bank_account_no: settings.bank_account_no,
		p_bank_account_name: settings.bank_account_name,
		p_qr_code_url: settings.qr_code_url,
		p_default_free_coins: settings.default_free_coins,
		p_default_cadangan_coins: settings.default_cadangan_coins,
		p_maintenance_mode: settings.maintenance_mode,
		p_block_unauthorized_client: settings.block_unauthorized_client,
		p_client_app_signature: settings.client_app_signature
	};
	let res;
	try {
		res = await callRpc("rpc_admin_update_settings", {
			...baseParams,
			p_server_code: settings.server_code || "SRV-CSH-2026-MAIN"
		}, token);
	} catch (err) {
		if (!isMissingRpcError(err)) throw err;
		res = await callRpc("rpc_admin_update_settings", baseParams, token);
	}
	const syncedAt = res.synced_at || (/* @__PURE__ */ new Date()).toISOString();
	writeClientCloudSnapshot({
		payment_info: {
			admin_wa: settings.admin_wa,
			bank_name: settings.bank_name,
			bank_account_no: settings.bank_account_no,
			bank_account_name: settings.bank_account_name,
			qr_code_url: settings.qr_code_url,
			default_free_coins: settings.default_free_coins,
			default_cadangan_coins: settings.default_cadangan_coins,
			config_updated_at: syncedAt
		},
		maintenance_mode: settings.maintenance_mode,
		config_updated_at: syncedAt,
		synced_at: syncedAt
	});
	broadcastClientCloudSync("payment-settings-updated");
	return res;
}
async function adminManagePackage(token, pkg) {
	invalidatePackagesCache();
	const baseLegacyParams = {
		p_id: pkg.id,
		p_name: pkg.name,
		p_package_type: pkg.package_type,
		p_coin_amount: pkg.coin_amount,
		p_duration_months: pkg.duration_months,
		p_price_idr: pkg.price_idr,
		p_description: pkg.description,
		p_qr_code_url: pkg.qr_code_url || "",
		p_is_active: pkg.is_active,
		p_sort_order: pkg.sort_order
	};
	const v16Params = {
		...baseLegacyParams,
		p_service_fee_percent: Math.min(Math.max(Number(pkg.service_fee_percent) || 0, 0), 100),
		p_tax_percent: Math.min(Math.max(Number(pkg.tax_percent) || 0, 0), 100),
		p_discount_percent: Math.min(Math.max(Number(pkg.discount_percent) || 0, 0), 100),
		p_promo_active: Boolean(pkg.promo_active),
		p_promo_poster_url: pkg.promo_poster_url || ""
	};
	let res;
	try {
		res = await callRpc("rpc_admin_manage_package", {
			...v16Params,
			p_promo_interval_minutes: Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0)
		}, token);
	} catch (err) {
		if (!isMissingRpcError(err)) throw err;
		try {
			res = await callRpc("rpc_admin_manage_package", v16Params, token);
		} catch (err2) {
			if (!isMissingRpcError(err2)) throw err2;
			res = await callRpc("rpc_admin_manage_package", baseLegacyParams, token);
		}
	}
	try {
		writeClientCloudSnapshot({
			packages: await fetchActivePackages(true),
			config_updated_at: res.synced_at || (/* @__PURE__ */ new Date()).toISOString(),
			synced_at: (/* @__PURE__ */ new Date()).toISOString()
		});
	} catch {}
	broadcastClientCloudSync("packages-updated");
	return res;
}
async function adminChangeCredentials(token, oldPassword, newUsername, newPassword) {
	return callRpc("rpc_admin_change_credentials", {
		p_old_password: oldPassword,
		p_new_username: newUsername,
		p_new_password: newPassword
	}, token);
}
async function adminToggleClientBlock(token, noWa, isBlocked, reason = "") {
	invalidateDashboardCache();
	const res = await callRpc("rpc_admin_toggle_client_block", {
		p_no_wa: noWa,
		p_is_blocked: isBlocked,
		p_block_reason: reason
	}, token);
	broadcastClientCloudSync("client-access-updated", {
		event: "BALANCE_UPDATED",
		no_wa: res.no_wa || noWa
	});
	return res;
}
async function adminResetClientEmail(token, noWa) {
	invalidateDashboardCache();
	try {
		const res = await callRpc("rpc_admin_reset_client_email", { p_no_wa: noWa }, token);
		broadcastClientCloudSync("client-email-reset", {
			event: "BALANCE_UPDATED",
			no_wa: res.no_wa || noWa
		});
		return res;
	} catch (err) {
		if (isMissingRpcError(err)) throw new Error("SCHEMA_NOT_READY: Fungsi Reset Email belum terpasang di Supabase. Jalankan ulang supabase/schema.sql di SQL Editor Supabase.");
		throw err;
	}
}
async function adminGetCustomers(token, search = "", filter = "ALL", limit = 20, offset = 0) {
	const raw = await callRpc("rpc_admin_get_customers", {
		p_search: search,
		p_filter: filter,
		p_limit: limit,
		p_offset: offset
	}, token);
	const customers = Array.isArray(raw?.customers) ? raw.customers : [];
	return {
		stats: raw?.stats || {
			total_customers: customers.length,
			active_unlimited: 0,
			low_coin_count: 0,
			blocked_count: 0,
			total_server_units: 0
		},
		customers
	};
}
async function adminUpsertCustomer(token, noWa, customerName, customerNotes, clientEmail) {
	invalidateDashboardCache();
	const baseParams = {
		p_no_wa: noWa,
		p_customer_name: customerName,
		p_customer_notes: customerNotes
	};
	if (clientEmail === void 0) return callRpc("rpc_admin_upsert_customer", baseParams, token);
	try {
		return await callRpc("rpc_admin_upsert_customer", {
			...baseParams,
			p_client_email: clientEmail.trim().toLowerCase()
		}, token);
	} catch (err) {
		if (!isMissingRpcError(err)) throw err;
		return callRpc("rpc_admin_upsert_customer", baseParams, token);
	}
}
async function adminDeleteCustomer(token, noWa) {
	invalidateDashboardCache();
	const res = await callRpc("rpc_admin_delete_customer", { p_no_wa: noWa }, token);
	broadcastClientCloudSync("customer-deleted", {
		event: "BALANCE_UPDATED",
		no_wa: res.no_wa || noWa
	});
	return res;
}
async function adminPruneInactiveCustomers(token, inactiveDays = 30) {
	invalidateDashboardCache();
	const res = await callRpc("rpc_admin_prune_inactive_customers", { p_inactive_days: inactiveDays }, token);
	const deletedCount = Number(res?.deleted_count || 0);
	if (deletedCount > 0) broadcastClientCloudSync("customers-pruned", { event: "BALANCE_UPDATED" });
	return {
		success: Boolean(res?.success ?? true),
		deleted_count: deletedCount,
		deleted_was: Array.isArray(res?.deleted_was) ? res.deleted_was : [],
		inactive_days: Number(res?.inactive_days || inactiveDays)
	};
}
async function adminAdjustCustomerCoins(token, noWa, bucket, delta, reason = "") {
	invalidateDashboardCache();
	const res = await callRpc("rpc_admin_adjust_customer_coins", {
		p_no_wa: noWa,
		p_bucket: bucket,
		p_delta: delta,
		p_reason: reason
	}, token);
	broadcastClientCloudSync("coins-adjusted", {
		event: "BALANCE_UPDATED",
		no_wa: noWa,
		total_coins: res.total_coins
	});
	return res;
}
async function adminSetCustomerUnlimited(token, noWa, months, clear = false) {
	invalidateDashboardCache();
	const res = await callRpc("rpc_admin_set_customer_unlimited", {
		p_no_wa: noWa,
		p_months: months,
		p_clear: clear
	}, token);
	broadcastClientCloudSync("unlimited-updated", {
		event: "BALANCE_UPDATED",
		no_wa: noWa
	});
	return res;
}
async function adminGetCustomerDetail(token, noWa) {
	const raw = await callRpc("rpc_admin_get_customer_detail", { p_no_wa: noWa }, token);
	if (!raw || !raw.customer) throw new Error("Data detail pelanggan tidak ditemukan.");
	return {
		customer: raw.customer,
		orders: Array.isArray(raw.orders) ? raw.orders : [],
		logs: Array.isArray(raw.logs) ? raw.logs : []
	};
}
async function loadImageSourceForCanvas(file) {
	if (typeof createImageBitmap === "function") try {
		const bitmap = await createImageBitmap(file);
		return {
			source: bitmap,
			width: bitmap.width,
			height: bitmap.height,
			cleanup: () => {
				try {
					bitmap.close();
				} catch {}
			}
		};
	} catch {}
	return await new Promise((resolve, reject) => {
		const objectUrl = URL.createObjectURL(file);
		const img = new Image();
		img.onload = () => {
			resolve({
				source: img,
				width: img.naturalWidth || img.width || 640,
				height: img.naturalHeight || img.height || 640,
				cleanup: () => URL.revokeObjectURL(objectUrl)
			});
		};
		img.onerror = () => {
			URL.revokeObjectURL(objectUrl);
			reject(/* @__PURE__ */ new Error("File gambar tidak dapat dibaca oleh perangkat ini. Gunakan format PNG/JPG/WebP."));
		};
		img.src = objectUrl;
	});
}
function isImageFileCompat(file) {
	if (file.type && file.type.startsWith("image/")) return true;
	return /\.(png|jpe?g|webp|gif|bmp|heic|heif|svg)$/i.test(file.name || "");
}
function encodeCanvasWithinLimit(source, srcWidth, srcHeight, dimSteps, maxBytes, maxCharLen) {
	const qualities = [
		.85,
		.72,
		.58,
		.45,
		.35
	];
	for (const maxDim of dimSteps) {
		let width = Math.max(srcWidth, 1);
		let height = Math.max(srcHeight, 1);
		if (width > maxDim || height > maxDim) {
			const ratio = Math.min(maxDim / width, maxDim / height);
			width = Math.max(Math.round(width * ratio), 1);
			height = Math.max(Math.round(height * ratio), 1);
		}
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Gagal memproses kanvas gambar.");
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(0, 0, width, height);
		ctx.drawImage(source, 0, 0, width, height);
		for (const mime of ["image/webp", "image/jpeg"]) for (const q of qualities) {
			const dataUrl = canvas.toDataURL(mime, q);
			if (mime === "image/webp" && !dataUrl.startsWith("data:image/webp")) break;
			const approxBytes = Math.ceil(dataUrl.length * 3 / 4);
			if (approxBytes <= maxBytes && dataUrl.length <= maxCharLen) return {
				dataUrl,
				sizeKb: Math.max(1, Math.round(approxBytes / 1024)),
				width,
				height
			};
		}
	}
	return null;
}
async function compressQrImageToDataUrl(file) {
	if (!isImageFileCompat(file)) throw new Error("File harus berupa gambar (PNG, JPG, atau WebP).");
	const loaded = await loadImageSourceForCanvas(file);
	try {
		const encoded = encodeCanvasWithinLimit(loaded.source, loaded.width, loaded.height, [
			640,
			480,
			360,
			280
		], 307200, 42e4);
		if (!encoded) throw new Error("Ukuran gambar QR melebihi batas maksimal 300 KB setelah kompresi.");
		return {
			dataUrl: encoded.dataUrl,
			sizeKb: encoded.sizeKb
		};
	} finally {
		loaded.cleanup();
	}
}
async function compressPromoPosterToDataUrl(file) {
	if (!isImageFileCompat(file)) throw new Error("File harus berupa gambar poster (PNG, JPG, atau WebP).");
	const loaded = await loadImageSourceForCanvas(file);
	try {
		const encoded = encodeCanvasWithinLimit(loaded.source, loaded.width, loaded.height, [
			1080,
			840,
			640,
			480
		], 389120, 55e4);
		if (!encoded) throw new Error("Ukuran poster promosi melebihi batas maksimal 380 KB setelah kompresi.");
		return encoded;
	} finally {
		loaded.cleanup();
	}
}
// src/components/AdminLoginView.tsx
var AdminLoginView = ({ onLoginSuccess }) => {
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [supabaseReady, setSupabaseReady] = (0, import_react.useState)(() => isSupabaseReady());
	const [checkingConn, setCheckingConn] = (0, import_react.useState)(false);
	const [connStatus, setConnStatus] = (0, import_react.useState)(null);
	const [showServerConfig, setShowServerConfig] = (0, import_react.useState)(() => isCapacitorNative() && !isSupabaseReady() && !getApiBaseUrl());
	const [serverUrlInput, setServerUrlInput] = (0, import_react.useState)(() => getApiBaseUrl());
	const [serverSaveMsg, setServerSaveMsg] = (0, import_react.useState)(null);
	const runHealthCheck = (0, import_react.useCallback)(async () => {
		setCheckingConn(true);
		try {
			const res = await pingServerKeepalive();
			setConnStatus(res);
			setSupabaseReady(isSupabaseReady());
			if (res.mode === "unconfigured") setShowServerConfig(true);
		} finally {
			setCheckingConn(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		runHealthCheck();
		return subscribeSupabaseConfigChange(() => {
			setSupabaseReady(isSupabaseReady());
		});
	}, [runHealthCheck]);
	const handleSaveServerUrl = async (e) => {
		e.preventDefault();
		setServerSaveMsg(null);
		setErrorMsg(null);
		const trimmed = serverUrlInput.trim();
		if (!trimmed) {
			setCustomServerUrl("");
			setServerSaveMsg("Alamat server kustom dihapus.");
			await runHealthCheck();
			return;
		}
		const saved = setCustomServerUrl(trimmed);
		if (!saved) {
			setErrorMsg("Alamat server tidak valid. Gunakan URL HTTPS resmi (contoh: https://domain-server.app).");
			return;
		}
		setServerUrlInput(saved);
		setServerSaveMsg(`Alamat server tersimpan: ${saved}`);
		await runHealthCheck();
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (loading) return;
		setErrorMsg(null);
		setLoading(true);
		try {
			onLoginSuccess(await adminLogin(username.trim(), password));
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "Gagal melakukan autentikasi admin.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-md flex-col items-center py-4 sm:py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 flex flex-col items-center text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative overflow-hidden rounded-3xl bg-white p-1.5 shadow-md ring-1 ring-slate-200/90",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-40 w-40 overflow-hidden rounded-2xl bg-slate-50 sm:h-48 sm:w-48",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/assets/aistudio/Gemini_Generated_Image_au5s1bau5s1bau5s_1f15be80.jfif",
							alt: "Logo Mahika Tech (Server Koin)",
							className: "h-full w-full scale-[1.48] object-cover object-center"
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-900",
					children: "Mahika Tech"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "mt-1.5 h-0.5 w-16 rounded-full bg-gradient-to-r from-blue-700 to-red-600"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-xs font-semibold text-slate-600",
					children: "(Server Koin)"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "h-1 w-full bg-gradient-to-r from-blue-700 via-blue-600 to-red-600"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-5 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-lg font-bold tracking-tight text-slate-900",
								children: "Login Admin Server"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Masuk untuk mengelola server coin & pelanggan"
							})] })]
						}), !supabaseReady && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowServerConfig((prev) => !prev),
								title: "Atur alamat server backend",
								className: "inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-3.5 w-3.5" }), "Server"]
							})
						})]
					}),
					connStatus && !connStatus.ok && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "alert",
						className: "mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold",
									children: "Koneksi Server Belum Siap"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "leading-relaxed text-amber-900",
									children: connStatus.detail
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: runHealthCheck,
								disabled: checkingConn,
								className: "inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${checkingConn ? "animate-spin" : ""}` }), checkingConn ? "Memeriksa Koneksi..." : "Cek Koneksi Server"]
							})
						})]
					}),
					showServerConfig && !supabaseReady && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveServerUrl,
						className: "mb-5 space-y-2.5 rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-slate-900",
								children: "Alamat Server Backend (Untuk APK Tanpa Supabase)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] leading-relaxed text-slate-600",
								children: "Jika build APK belum menyertakan variabel Supabase, masukkan URL server HTTPS aplikasi web Anda agar APK terhubung ke backend."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-2 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "url",
									value: serverUrlInput,
									onChange: (e) => setServerUrlInput(e.target.value),
									placeholder: "https://server-anda.run.app",
									className: "min-h-[40px] flex-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "min-h-[40px] rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0",
									children: "Simpan & Tes"
								})]
							}),
							serverSaveMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1.5 text-[11px] font-medium text-emerald-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 shrink-0" }), serverSaveMsg]
							})
						]
					}),
					errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "alert",
						className: "mb-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800",
						children: errorMsg
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "admin-username",
								className: "mb-1.5 block text-xs font-semibold text-slate-700",
								children: "Username Admin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "admin-username",
									type: "text",
									required: true,
									autoComplete: "username",
									value: username,
									onChange: (e) => setUsername(e.target.value),
									placeholder: "Masukkan username admin",
									className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "admin-password",
								className: "mb-1.5 block text-xs font-semibold text-slate-700",
								children: "Password Admin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "admin-password",
										type: showPassword ? "text" : "password",
										required: true,
										autoComplete: "current-password",
										value: password,
										onChange: (e) => setPassword(e.target.value),
										placeholder: "Masukkan password admin",
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-12 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPassword((prev) => !prev),
										"aria-label": showPassword ? "Sembunyikan password" : "Tampilkan password",
										className: "absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800",
										children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: loading,
								className: "mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60",
								children: loading ? "Memproses Login..." : "Masuk ke Panel Server"
							})
						]
					})
				]
			})]
		})]
	});
};
// node_modules/@capacitor/local-notifications/dist/esm/definitions.js
/**
* Day of the week. Used for scheduling notifications on a particular weekday.
*/
var Weekday;
(function(Weekday) {
	Weekday[Weekday["Sunday"] = 1] = "Sunday";
	Weekday[Weekday["Monday"] = 2] = "Monday";
	Weekday[Weekday["Tuesday"] = 3] = "Tuesday";
	Weekday[Weekday["Wednesday"] = 4] = "Wednesday";
	Weekday[Weekday["Thursday"] = 5] = "Thursday";
	Weekday[Weekday["Friday"] = 6] = "Friday";
	Weekday[Weekday["Saturday"] = 7] = "Saturday";
})(Weekday || (Weekday = {}));
// node_modules/@capacitor/local-notifications/dist/esm/index.js
var LocalNotifications = registerPlugin("LocalNotifications", { web: () => __vitePreload(() => import("./C8L5s1XW.js").then((m) => new m.LocalNotificationsWeb()), __vite__mapDeps([2,1])) });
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
// src/lib/notifications.ts
var ANDROID_ORDER_CHANNEL_ID = "mahika_orders_urgent_v2";
var androidChannelReady = false;
function isNativeCapacitor() {
	try {
		return Capacitor.isNativePlatform();
	} catch {
		return false;
	}
}
async function initAndroidNotificationChannel() {
	if (!isNativeCapacitor() || Capacitor.getPlatform() !== "android" || androidChannelReady) return;
	try {
		await LocalNotifications.createChannel({
			id: ANDROID_ORDER_CHANNEL_ID,
			name: "Pop-Up Order Coin Masuk",
			description: "Notifikasi pop-up prioritas tinggi saat ada order coin baru dari pelanggan",
			importance: 5,
			visibility: 1,
			vibration: true,
			lights: true,
			lightColor: "#dc2626"
		});
		androidChannelReady = true;
	} catch {}
}
function getNativeAndroidPopupCapabilities() {
	if (typeof window === "undefined" || !isNativeCapacitor()) return null;
	const win = window;
	const getter = win.AndroidBridge?.getPopupCapabilities;
	if (typeof getter !== "function") return null;
	try {
		const raw = getter.call(win.AndroidBridge);
		const parsed = JSON.parse(raw);
		return {
			available: Boolean(parsed.available),
			notificationsEnabled: Boolean(parsed.notificationsEnabled),
			fullScreenIntentAllowed: Boolean(parsed.fullScreenIntentAllowed),
			overlayAllowed: Boolean(parsed.overlayAllowed)
		};
	} catch {
		return null;
	}
}
function openAndroidFullScreenIntentSettings() {
	if (typeof window === "undefined") return false;
	const win = window;
	if (typeof win.AndroidBridge?.requestFullScreenIntentPermission === "function") try {
		win.AndroidBridge.requestFullScreenIntentPermission();
		return true;
	} catch {
		return false;
	}
	return false;
}
function openAndroidOverlaySettings() {
	if (typeof window === "undefined") return false;
	const win = window;
	if (typeof win.AndroidBridge?.requestOverlayPermission === "function") try {
		win.AndroidBridge.requestOverlayPermission();
		return true;
	} catch {
		return false;
	}
	return false;
}
function getNotificationPermissionState() {
	if (typeof window === "undefined") return "unsupported";
	if (isNativeCapacitor()) return "default";
	if (typeof Notification === "undefined") return "unsupported";
	return Notification.permission;
}
async function getNotificationPermissionStateAsync() {
	if (typeof window === "undefined") return "unsupported";
	if (isNativeCapacitor()) try {
		const status = await LocalNotifications.checkPermissions();
		if (status.display === "granted") return "granted";
		if (status.display === "denied") return "denied";
		return "default";
	} catch {
		return "default";
	}
	return getNotificationPermissionState();
}
async function requestOrderNotificationPermission() {
	if (typeof window === "undefined") return "unsupported";
	if (isNativeCapacitor()) try {
		await initAndroidNotificationChannel();
		const status = await LocalNotifications.requestPermissions();
		if (status.display === "granted") return "granted";
		if (status.display === "denied") return "denied";
		return "default";
	} catch {
		return "default";
	}
	if (typeof Notification === "undefined") return "unsupported";
	try {
		return await Notification.requestPermission();
	} catch {
		return Notification.permission || "default";
	}
}
function subscribeAndroidNotificationTap(onTap) {
	if (!isNativeCapacitor()) return () => {};
	let disposed = false;
	let handle = null;
	LocalNotifications.addListener("localNotificationActionPerformed", (event) => {
		onTap((event.notification?.extra)?.orderId);
	}).then((listener) => {
		if (disposed) listener.remove().catch(() => {});
		else handle = listener;
	}).catch(() => {});
	return () => {
		disposed = true;
		if (handle) handle.remove().catch(() => {});
	};
}
function subscribeOpenOrderPopupRequest(onOpen) {
	if (typeof window === "undefined") return () => {};
	const win = window;
	if (win.__pendingOrderPopupDetail) {
		const pending = win.__pendingOrderPopupDetail;
		win.__pendingOrderPopupDetail = null;
		window.setTimeout(() => onOpen(pending), 0);
	}
	const handler = (evt) => {
		const detail = evt.detail || {};
		win.__pendingOrderPopupDetail = null;
		onOpen(detail);
	};
	window.addEventListener("coinserver:open-order-popup", handler);
	return () => {
		window.removeEventListener("coinserver:open-order-popup", handler);
	};
}
function playOrderAlertSound() {
	if (typeof window === "undefined") return;
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return;
		const ctx = new AudioCtx();
		const now = ctx.currentTime;
		[
			{
				freq: 880,
				start: 0,
				duration: .14
			},
			{
				freq: 1174.66,
				start: .15,
				duration: .15
			},
			{
				freq: 1396.91,
				start: .31,
				duration: .22
			},
			{
				freq: 1174.66,
				start: .62,
				duration: .14
			},
			{
				freq: 1396.91,
				start: .77,
				duration: .26
			}
		].forEach((n) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "triangle";
			osc.frequency.setValueAtTime(n.freq, now + n.start);
			gain.gain.setValueAtTime(1e-4, now + n.start);
			gain.gain.exponentialRampToValueAtTime(.24, now + n.start + .02);
			gain.gain.exponentialRampToValueAtTime(1e-4, now + n.start + n.duration);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now + n.start);
			osc.stop(now + n.start + n.duration + .02);
		});
		window.setTimeout(() => {
			ctx.close().catch(() => {});
		}, 1250);
	} catch {}
}
function vibrateOrderAlert() {
	if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
	try {
		navigator.vibrate([
			300,
			120,
			300,
			120,
			450
		]);
	} catch {}
}
function stableNotificationId(seed) {
	let hash = 0;
	for (let i = 0; i < seed.length; i++) hash = hash * 31 + seed.charCodeAt(i) | 0;
	const positive = Math.abs(hash) % 2e9;
	return positive > 0 ? positive : Math.floor(Date.now() % 2e9);
}
function dispatchApkAndBrowserOrderNotification(order, totalPending) {
	if (typeof window === "undefined") return;
	const nominal = order.amount_idr > 0 ? formatIDR(order.amount_idr) : "Nego via WA";
	const title = `Order Coin Masuk (${order.order_code})`;
	const body = `${order.package_name} · ${nominal} · Pelanggan ${formatWhatsAppDisplay(order.no_wa)}${totalPending > 1 ? ` (+${totalPending - 1} order pending lain)` : ""}`;
	const payload = {
		order_id: order.id,
		order_code: order.order_code,
		no_wa: order.no_wa,
		package_name: order.package_name,
		amount_idr: order.amount_idr,
		total_pending: totalPending,
		title,
		body
	};
	try {
		window.dispatchEvent(new CustomEvent("coinserver:new-order", { detail: payload }));
	} catch {}
	const win = window;
	let handledByNativeBridge = false;
	try {
		if (win.AndroidBridge && typeof win.AndroidBridge.onNewCoinOrder === "function") {
			win.AndroidBridge.onNewCoinOrder(JSON.stringify(payload));
			handledByNativeBridge = true;
		}
	} catch {
		handledByNativeBridge = false;
	}
	if (isNativeCapacitor()) {
		if (handledByNativeBridge) return;
		(async () => {
			try {
				await initAndroidNotificationChannel();
				const perm = await LocalNotifications.checkPermissions();
				if (perm.display === "prompt" || perm.display === "prompt-with-rationale") await LocalNotifications.requestPermissions();
				await LocalNotifications.schedule({ notifications: [{
					id: stableNotificationId(order.id || order.order_code),
					title,
					body,
					channelId: ANDROID_ORDER_CHANNEL_ID,
					schedule: {
						at: new Date(Date.now() + 120),
						allowWhileIdle: true
					},
					extra: {
						orderId: order.id,
						orderCode: order.order_code
					}
				}] });
			} catch {}
		})();
		return;
	}
	if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
	const showViaNotificationConstructor = () => {
		try {
			const notif = new Notification(title, {
				body,
				icon: "/pwa-192x192.png",
				badge: "/pwa-192x192.png",
				tag: `coin-order-${order.id}`,
				renotify: true,
				requireInteraction: true
			});
			notif.onclick = () => {
				try {
					window.focus();
					window.dispatchEvent(new CustomEvent("coinserver:open-order-popup", { detail: {
						orderId: order.id,
						orderCode: order.order_code
					} }));
					notif.close();
				} catch {}
			};
		} catch {}
	};
	if (typeof navigator !== "undefined" && "serviceWorker" in navigator) navigator.serviceWorker.getRegistration().then((reg) => {
		if (reg && typeof reg.showNotification === "function") return reg.showNotification(title, {
			body,
			icon: "/pwa-192x192.png",
			badge: "/pwa-192x192.png",
			tag: `coin-order-${order.id}`,
			renotify: true,
			requireInteraction: true,
			vibrate: [
				300,
				120,
				300,
				120,
				450
			],
			data: payload
		});
		showViaNotificationConstructor();
	}).catch(() => {
		showViaNotificationConstructor();
	});
	else showViaNotificationConstructor();
}
// src/lib/types.ts
function computePackagePricing(pkg) {
	if (pkg.package_type === "NEGO") return {
		basePrice: 0,
		serviceFeePercent: 0,
		taxPercent: 0,
		discountPercent: 0,
		serviceFeeAmount: 0,
		taxAmount: 0,
		discountAmount: 0,
		finalPrice: 0,
		hasAdjustments: false
	};
	const basePrice = Math.max(0, Math.round(Number(pkg.price_idr) || 0));
	const serviceFeePercent = Math.min(Math.max(Number(pkg.service_fee_percent) || 0, 0), 100);
	const taxPercent = Math.min(Math.max(Number(pkg.tax_percent) || 0, 0), 100);
	const discountPercent = Math.min(Math.max(Number(pkg.discount_percent) || 0, 0), 100);
	const discountAmount = Math.round(basePrice * discountPercent / 100);
	const serviceFeeAmount = Math.round(basePrice * serviceFeePercent / 100);
	const taxAmount = Math.round(basePrice * taxPercent / 100);
	return {
		basePrice,
		serviceFeePercent,
		taxPercent,
		discountPercent,
		serviceFeeAmount,
		taxAmount,
		discountAmount,
		finalPrice: Math.max(0, basePrice - discountAmount + serviceFeeAmount + taxAmount),
		hasAdjustments: serviceFeePercent > 0 || taxPercent > 0 || discountPercent > 0
	};
}
// src/lib/clientConnector.ts?raw
var clientConnector_default = "/**\n * MODUL PENGHUBUNG COIN SERVER <-> APLIKASI CLIENT (WEB & ANDROID APK)\n * Salin file ini ke proyek aplikasi Client Anda (misal: src/lib/clientConnector.ts).\n * Membutuhkan dependensi: @supabase/supabase-js\n */\nimport { createClient, type SupabaseClient } from '@supabase/supabase-js';\n\nexport interface CoinConnectorConfig {\n  serverCode: string;\n  clientAccessKey: string;\n  supabaseUrl: string;\n  supabaseAnonKey: string;\n  email?: string;\n}\n\nexport interface ApprovedOrderNotification {\n  order_code: string;\n  no_wa: string;\n  package_name?: string;\n  package_type?: 'COIN' | 'UNLIMITED' | 'NEGO';\n  coin_amount?: number;\n  duration_months?: number;\n  total_coins?: number;\n  synced_at: string;\n}\n\nexport interface OrderApprovalCallbacks {\n  onStatusUpdate: (statusData: Record<string, unknown>) => void;\n  onOrderApproved?: (notice: ApprovedOrderNotification) => void;\n  onConfigUpdate?: () => void;\n}\n\nexport interface ConnectorCoinPackage {\n  id: string;\n  name: string;\n  package_type: 'COIN' | 'UNLIMITED' | 'NEGO';\n  coin_amount: number;\n  duration_months: number;\n  price_idr: number;\n  service_fee_percent?: number;\n  tax_percent?: number;\n  discount_percent?: number;\n  promo_active?: boolean;\n  promo_poster_url?: string;\n  promo_interval_minutes?: number;\n  description: string;\n  qr_code_url: string;\n  is_active: boolean;\n  sort_order: number;\n}\n\nexport interface ConnectorPricingBreakdown {\n  basePrice: number;\n  serviceFeePercent: number;\n  taxPercent: number;\n  discountPercent: number;\n  serviceFeeAmount: number;\n  taxAmount: number;\n  discountAmount: number;\n  finalPrice: number;\n  hasAdjustments: boolean;\n}\n\n/**\n * Hitung rincian harga akhir paket (Harga Dasar - Diskon % + Layanan % + Pajak %)\n * identik dengan perhitungan server & halaman Pusat Coin.\n */\nexport function computeConnectorPackagePricing(\n  pkg: Pick<\n    ConnectorCoinPackage,\n    'package_type' | 'price_idr' | 'service_fee_percent' | 'tax_percent' | 'discount_percent'\n  >\n): ConnectorPricingBreakdown {\n  if (pkg.package_type === 'NEGO') {\n    return {\n      basePrice: 0,\n      serviceFeePercent: 0,\n      taxPercent: 0,\n      discountPercent: 0,\n      serviceFeeAmount: 0,\n      taxAmount: 0,\n      discountAmount: 0,\n      finalPrice: 0,\n      hasAdjustments: false,\n    };\n  }\n  const basePrice = Math.max(0, Math.round(Number(pkg.price_idr) || 0));\n  const serviceFeePercent = Math.min(Math.max(Number(pkg.service_fee_percent) || 0, 0), 100);\n  const taxPercent = Math.min(Math.max(Number(pkg.tax_percent) || 0, 0), 100);\n  const discountPercent = Math.min(Math.max(Number(pkg.discount_percent) || 0, 0), 100);\n  const discountAmount = Math.round((basePrice * discountPercent) / 100);\n  const serviceFeeAmount = Math.round((basePrice * serviceFeePercent) / 100);\n  const taxAmount = Math.round((basePrice * taxPercent) / 100);\n  return {\n    basePrice,\n    serviceFeePercent,\n    taxPercent,\n    discountPercent,\n    serviceFeeAmount,\n    taxAmount,\n    discountAmount,\n    finalPrice: Math.max(0, basePrice - discountAmount + serviceFeeAmount + taxAmount),\n    hasAdjustments: serviceFeePercent > 0 || taxPercent > 0 || discountPercent > 0,\n  };\n}\n\nconst CLIENT_PROMO_LAST_SHOWN_PREFIX = 'mahika_promo_last_shown_';\n\n/**\n * Filter paket promosi aktif yang waktunya muncul berdasarkan promo_interval_minutes.\n * - promo_interval_minutes <= 0: selalu tampil terus.\n * - promo_interval_minutes > 0: muncul otomatis setiap N menit selama displayWindowMs (default 30 detik).\n */\nexport function filterDuePromoPackages(\n  packages: ConnectorCoinPackage[],\n  visibleUntilMap: Record<string, number>,\n  displayWindowMs = 30_000,\n  nowMs = Date.now()\n): ConnectorCoinPackage[] {\n  return packages.filter((pkg) => {\n    if (!pkg.is_active || !pkg.promo_active || !pkg.promo_poster_url) return false;\n    const intervalMins = Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0);\n    if (intervalMins <= 0) return true;\n\n    const currentUntil = visibleUntilMap[pkg.id] || 0;\n    if (currentUntil > nowMs) return true;\n\n    let lastShown = 0;\n    try {\n      lastShown = Number(localStorage.getItem(`${CLIENT_PROMO_LAST_SHOWN_PREFIX}${pkg.id}`) || '0') || 0;\n    } catch {\n      lastShown = 0;\n    }\n    if (!lastShown || nowMs - lastShown >= intervalMins * 60_000) {\n      visibleUntilMap[pkg.id] = nowMs + displayWindowMs;\n      try {\n        localStorage.setItem(`${CLIENT_PROMO_LAST_SHOWN_PREFIX}${pkg.id}`, String(nowMs));\n      } catch {\n        // Abaikan jika storage terbatas\n      }\n      return true;\n    }\n    return false;\n  });\n}\n\nconst CLIENT_EMAIL_KEY = 'mahika_client_email_v1';\n\nexport class CoinServerConnector {\n  private readonly client: SupabaseClient;\n  private readonly config: CoinConnectorConfig;\n\n  constructor(config: CoinConnectorConfig) {\n    this.config = config;\n    this.client = createClient(config.supabaseUrl, config.supabaseAnonKey, {\n      auth: { persistSession: false, autoRefreshToken: false },\n    });\n  }\n\n  /**\n   * Normalisasi & validasi alamat email untuk aturan 1 Email = 1 No HP (Bebas Device).\n   */\n  static normalizeEmail(raw: string): string | null {\n    const clean = (raw || '').trim().toLowerCase();\n    if (!clean || clean.length > 160 || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(clean)) {\n      return null;\n    }\n    return clean;\n  }\n\n  /**\n   * Simpan email client yang sedang login agar tetap sinkron dengan nomor HP/WA di perangkat mana pun.\n   */\n  static saveClientEmail(rawEmail: string): string | null {\n    const email = CoinServerConnector.normalizeEmail(rawEmail);\n    if (!email) return null;\n    try {\n      localStorage.setItem(CLIENT_EMAIL_KEY, email);\n    } catch {\n      // Abaikan\n    }\n    try {\n      sessionStorage.setItem(CLIENT_EMAIL_KEY, email);\n    } catch {\n      // Abaikan\n    }\n    return email;\n  }\n\n  static getSavedClientEmail(): string | null {\n    const candidates: Array<string | null> = [];\n    try {\n      candidates.push(localStorage.getItem(CLIENT_EMAIL_KEY));\n    } catch {\n      // Abaikan\n    }\n    try {\n      candidates.push(sessionStorage.getItem(CLIENT_EMAIL_KEY));\n    } catch {\n      // Abaikan\n    }\n    for (const c of candidates) {\n      const normalized = c ? CoinServerConnector.normalizeEmail(c) : null;\n      if (normalized) return normalized;\n    }\n    return null;\n  }\n\n  static clearSavedClientEmail(): void {\n    try {\n      localStorage.removeItem(CLIENT_EMAIL_KEY);\n    } catch {\n      // Abaikan\n    }\n    try {\n      sessionStorage.removeItem(CLIENT_EMAIL_KEY);\n    } catch {\n      // Abaikan\n    }\n  }\n\n  /**\n   * Deteksi apakah error berasal dari aturan 1 Email = 1 Nomor HP/WA.\n   */\n  static isEmailBindingError(err: unknown): boolean {\n    const upper = (err instanceof Error ? err.message : String(err || '')).toUpperCase();\n    return (\n      upper.includes('EMAIL_ALREADY_BOUND') ||\n      upper.includes('WA_BOUND_TO_OTHER_EMAIL') ||\n      upper.includes('INVALID_CLIENT_EMAIL')\n    );\n  }\n\n  private resolveEmail(rawEmail?: string): string {\n    const candidate = (rawEmail ?? this.config.email ?? '').trim();\n    if (!candidate) return '';\n    const normalized = CoinServerConnector.normalizeEmail(candidate);\n    if (!normalized) {\n      throw new Error('Format alamat email tidak valid.');\n    }\n    return normalized;\n  }\n\n  /**\n   * Normalisasi nomor HP/WA ke standar 08xxxxxxxxxx\n   */\n  static normalizePhone08(raw: string): string | null {\n    let clean = (raw || '').replace(/[^0-9]/g, '');\n    if (clean.startsWith('62')) clean = '0' + clean.slice(2);\n    else if (clean.startsWith('8')) clean = '0' + clean;\n    if (!clean.startsWith('08') || clean.length < 10 || clean.length > 14) return null;\n    return clean;\n  }\n\n  /**\n   * Simpan nomor HP/WA client secara permanen agar tidak hilang saat disegarkan / buka ulang app\n   */\n  static saveClientPhone(rawPhone: string): string | null {\n    const phone = CoinServerConnector.normalizePhone08(rawPhone);\n    if (!phone) return null;\n    const key = 'mahika_client_wa_v1';\n    try {\n      localStorage.setItem(key, phone);\n    } catch {\n      // Abaikan\n    }\n    try {\n      sessionStorage.setItem(key, phone);\n    } catch {\n      // Abaikan\n    }\n    try {\n      if (typeof document !== 'undefined') {\n        document.cookie = `${key}=${encodeURIComponent(phone)}; path=/; max-age=31536000; SameSite=Lax`;\n      }\n    } catch {\n      // Abaikan\n    }\n    return phone;\n  }\n\n  /**\n   * Ambil nomor HP/WA client yang tersimpan (tahan refresh)\n   */\n  static getSavedClientPhone(): string | null {\n    const key = 'mahika_client_wa_v1';\n    const candidates: Array<string | null> = [];\n    try {\n      candidates.push(localStorage.getItem(key));\n    } catch {\n      // Abaikan\n    }\n    try {\n      candidates.push(sessionStorage.getItem(key));\n    } catch {\n      // Abaikan\n    }\n    try {\n      if (typeof document !== 'undefined') {\n        const m = document.cookie.split('; ').find((r) => r.startsWith(`${key}=`));\n        if (m) candidates.push(decodeURIComponent(m.split('=').slice(1).join('=')));\n      }\n    } catch {\n      // Abaikan\n    }\n    for (const c of candidates) {\n      const normalized = c ? CoinServerConnector.normalizePhone08(c) : null;\n      if (normalized) return normalized;\n    }\n    return null;\n  }\n\n  /**\n   * Hapus nomor WA tersimpan (panggil hanya saat user logout akun client)\n   */\n  static clearSavedClientPhone(): void {\n    const key = 'mahika_client_wa_v1';\n    try {\n      localStorage.removeItem(key);\n    } catch {\n      // Abaikan\n    }\n    try {\n      sessionStorage.removeItem(key);\n    } catch {\n      // Abaikan\n    }\n    try {\n      if (typeof document !== 'undefined') {\n        document.cookie = `${key}=; path=/; max-age=0; SameSite=Lax`;\n      }\n    } catch {\n      // Abaikan\n    }\n  }\n\n  /**\n   * Cek status server (maintenance / blokir / integritas / aturan 1 Email = 1 No HP) & ambil saldo client.\n   * Bebas dipakai di perangkat mana saja selama pasangan Email & No HP/WA sesuai.\n   */\n  async getStatus(rawPhone: string, rawEmail?: string) {\n    const phone = CoinServerConnector.normalizePhone08(rawPhone);\n    if (!phone) throw new Error('Nomor HP/WA tidak valid (wajib format 08...).');\n    const email = this.resolveEmail(rawEmail);\n\n    const { data, error } = await this.client.rpc('rpc_client_get_status', {\n      p_no_wa: phone,\n      p_app_signature: this.config.clientAccessKey,\n      p_email: email,\n    });\n    if (error) throw new Error(error.message);\n    return data;\n  }\n\n  /**\n   * Potong 1 Coin untuk 1 Transaksi (atau 0 jika Unlimited aktif).\n   */\n  async consumeTransaction(rawPhone: string, refCode = '', rawEmail?: string) {\n    const phone = CoinServerConnector.normalizePhone08(rawPhone);\n    if (!phone) throw new Error('Nomor HP/WA tidak valid.');\n    const email = this.resolveEmail(rawEmail);\n\n    const { data, error } = await this.client.rpc('rpc_client_consume_coins', {\n      p_no_wa: phone,\n      p_action_type: 'TRANSAKSI',\n      p_ref_code: refCode,\n      p_app_signature: this.config.clientAccessKey,\n      p_email: email,\n    });\n    if (error) throw new Error(error.message);\n    return data;\n  }\n\n  /**\n   * Potong 50 Coin untuk 1 Ekspor Data (atau 0 jika Unlimited aktif).\n   */\n  async consumeExport(rawPhone: string, refCode = '', rawEmail?: string) {\n    const phone = CoinServerConnector.normalizePhone08(rawPhone);\n    if (!phone) throw new Error('Nomor HP/WA tidak valid.');\n    const email = this.resolveEmail(rawEmail);\n\n    const { data, error } = await this.client.rpc('rpc_client_consume_coins', {\n      p_no_wa: phone,\n      p_action_type: 'EKSPOR',\n      p_ref_code: refCode,\n      p_app_signature: this.config.clientAccessKey,\n      p_email: email,\n    });\n    if (error) throw new Error(error.message);\n    return data;\n  }\n\n  /**\n   * Buat Order Pembelian Coin (menghasilkan ORD-YYYYMMDD-XXXX + QR Code khusus paket).\n   */\n  async createOrder(rawPhone: string, packageId: string, rawEmail?: string) {\n    const phone = CoinServerConnector.normalizePhone08(rawPhone);\n    if (!phone) throw new Error('Nomor HP/WA tidak valid.');\n    const email = this.resolveEmail(rawEmail);\n\n    const { data, error } = await this.client.rpc('rpc_client_create_order', {\n      p_no_wa: phone,\n      p_package_id: packageId,\n      p_app_signature: this.config.clientAccessKey,\n      p_email: email,\n    });\n    if (error) throw new Error(error.message);\n\n    try {\n      const ord = (data as { order?: { id?: string; order_code?: string; package_name?: string; amount_idr?: number } })?.order;\n      const ch = this.client.channel('mahika-admin-orders');\n      ch.subscribe((status) => {\n        if (status === 'SUBSCRIBED') {\n          void ch\n            .send({\n              type: 'broadcast',\n              event: 'new-order',\n              payload: {\n                order_id: ord?.id,\n                order_code: ord?.order_code,\n                package_name: ord?.package_name,\n                amount_idr: ord?.amount_idr,\n                created_at: new Date().toISOString(),\n              },\n            })\n            .finally(() => {\n              void this.client.removeChannel(ch);\n            });\n        }\n      });\n    } catch {\n      // Abaikan jika realtime sedang tidak tersambung; trigger DB tetap aktif\n    }\n\n    return data;\n  }\n\n  /**\n   * Sinkronkan daftar paket aktif dan info pembayaran terbaru dari cloud Supabase\n   * lalu simpan ke penyimpanan cloud/lokal aplikasi client.\n   */\n  async syncPackagesAndPayment(rawPhone: string, rawEmail?: string) {\n    const [statusRes, pkgRes] = await Promise.all([\n      this.getStatus(rawPhone, rawEmail),\n      this.client\n        .from('coin_packages')\n        .select('id, name, package_type, coin_amount, duration_months, price_idr, service_fee_percent, tax_percent, discount_percent, promo_active, promo_poster_url, promo_interval_minutes, description, qr_code_url, is_active, sort_order')\n        .eq('is_active', true)\n        .order('sort_order', { ascending: true }),\n    ]);\n    if (pkgRes.error) throw new Error(pkgRes.error.message);\n\n    const snapshot = {\n      packages: pkgRes.data || [],\n      payment_info: statusRes?.payment_info || null,\n      maintenance_mode: Boolean(statusRes?.maintenance_mode),\n      synced_at: new Date().toISOString(),\n    };\n    try {\n      localStorage.setItem('mahika_client_cloud_snapshot', JSON.stringify(snapshot));\n    } catch {\n      // Abaikan jika storage terbatas\n    }\n    return snapshot;\n  }\n\n  /**\n   * Berlangganan pembaruan paket & pembayaran secara real-time dari cloud Supabase.\n   */\n  subscribeConfigUpdates(onUpdate: () => void) {\n    const channel = this.client\n      .channel('mahika-client-config-sync')\n      .on('postgres_changes', { event: '*', schema: 'public', table: 'coin_packages' }, () => {\n        onUpdate();\n      })\n      .subscribe();\n\n    return () => {\n      this.client.removeChannel(channel);\n    };\n  }\n\n  /**\n   * Berlangganan persetujuan order & pembaruan saldo coin secara otomatis (real-time).\n   * Saat Admin menekan \"Setujui\", saldo di Client langsung terupdate dan memicu notifikasi \"Pembelian Berhasil\".\n   * Hemat egress: hanya melakukan cek cadangan setiap 10 detik JIKA ada order berstatus PENDING.\n   */\n  subscribeOrderApproval(rawPhone: string, callbacks: OrderApprovalCallbacks, rawEmail?: string) {\n    const phone = CoinServerConnector.normalizePhone08(rawPhone);\n    if (!phone) throw new Error('Nomor HP/WA tidak valid (wajib format 08...).');\n    const resolvedEmail = this.resolveEmail(rawEmail);\n\n    const seenKey = `mahika_seen_approved_${phone}`;\n    let seenCodes: Set<string>;\n    try {\n      seenCodes = new Set(JSON.parse(localStorage.getItem(seenKey) || '[]'));\n    } catch {\n      seenCodes = new Set();\n    }\n    const pendingCodes = new Set<string>();\n    let timer: ReturnType<typeof setInterval> | null = null;\n    let disposed = false;\n\n    const saveSeen = () => {\n      try {\n        localStorage.setItem(seenKey, JSON.stringify(Array.from(seenCodes).slice(-30)));\n      } catch {\n        // Abaikan\n      }\n    };\n\n    const syncNow = async () => {\n      if (disposed) return;\n      try {\n        const res = await this.getStatus(phone, resolvedEmail);\n        if (disposed) return;\n        callbacks.onStatusUpdate(res);\n\n        const orders = Array.isArray(res?.recent_orders) ? res.recent_orders : [];\n        let hasPending = false;\n\n        for (const ord of orders) {\n          if (ord.status === 'PENDING') {\n            hasPending = true;\n            pendingCodes.add(ord.order_code);\n          } else if (ord.status === 'APPROVED' && !seenCodes.has(ord.order_code)) {\n            const approvedAt = new Date(ord.processed_at || ord.created_at).getTime();\n            const isFresh = pendingCodes.has(ord.order_code) || Date.now() - approvedAt <= 180000;\n            seenCodes.add(ord.order_code);\n            pendingCodes.delete(ord.order_code);\n            if (isFresh) {\n              callbacks.onOrderApproved?.({\n                order_code: ord.order_code,\n                no_wa: phone,\n                package_name: ord.package_name,\n                package_type: ord.package_type,\n                coin_amount: ord.coin_amount,\n                duration_months: ord.duration_months,\n                total_coins: res?.client?.total_coins,\n                synced_at: ord.processed_at || new Date().toISOString(),\n              });\n            }\n          }\n        }\n        saveSeen();\n\n        if (hasPending && !timer) {\n          timer = setInterval(() => {\n            if (typeof document === 'undefined' || document.visibilityState === 'visible') {\n              void syncNow();\n            }\n          }, 10000);\n        } else if (!hasPending && timer) {\n          clearInterval(timer);\n          timer = null;\n        }\n      } catch {\n        // Abaikan error sementara saat reconnect\n      }\n    };\n\n    const channel = this.client\n      .channel('mahika-client-sync', { config: { broadcast: { self: false } } })\n      .on('broadcast', { event: 'sync' }, ({ payload }) => {\n        if (!payload) return;\n        if (payload.event === 'CONFIG_UPDATED') {\n          callbacks.onConfigUpdate?.();\n          void syncNow();\n          return;\n        }\n        if (payload.no_wa && payload.no_wa !== phone) return;\n\n        if (payload.event === 'ORDER_APPROVED' && payload.order_code && !seenCodes.has(payload.order_code)) {\n          seenCodes.add(payload.order_code);\n          pendingCodes.delete(payload.order_code);\n          saveSeen();\n          callbacks.onOrderApproved?.({\n            order_code: payload.order_code,\n            no_wa: phone,\n            package_name: payload.package_name,\n            package_type: payload.package_type,\n            coin_amount: payload.coin_amount,\n            duration_months: payload.duration_months,\n            total_coins: payload.total_coins,\n            synced_at: payload.synced_at || new Date().toISOString(),\n          });\n        }\n        void syncNow();\n      })\n      .subscribe();\n\n    const onWindowFocus = () => {\n      void syncNow();\n    };\n    if (typeof window !== 'undefined') {\n      window.addEventListener('focus', onWindowFocus);\n    }\n\n    void syncNow();\n\n    return () => {\n      disposed = true;\n      if (timer) clearInterval(timer);\n      if (typeof window !== 'undefined') {\n        window.removeEventListener('focus', onWindowFocus);\n      }\n      this.client.removeChannel(channel);\n    };\n  }\n}\n";
// src/components/AdminConnectionsView.tsx
var AdminConnectionsView = ({ token, settings, clients, onRefresh, onAuthError }) => {
	const [copiedKey, setCopiedKey] = (0, import_react.useState)(null);
	const [busyAction, setBusyAction] = (0, import_react.useState)(null);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const [supabaseUrl, setSupabaseUrl] = (0, import_react.useState)(() => getActiveSupabaseUrl());
	const [supabaseAnonKey, setSupabaseAnonKey] = (0, import_react.useState)(() => getActiveSupabaseAnonKey());
	(0, import_react.useEffect)(() => {
		const sync = () => {
			setSupabaseUrl(getActiveSupabaseUrl());
			setSupabaseAnonKey(getActiveSupabaseAnonKey());
		};
		sync();
		return subscribeSupabaseConfigChange(sync);
	}, []);
	const safeClients = Array.isArray(clients) ? clients : [];
	const safeSettings = settings || {
		server_code: "SRV-CSH-2026-MAIN",
		admin_wa: "081234567890",
		bank_name: "BCA",
		bank_account_no: "-",
		bank_account_name: "Mahika Tech",
		qr_code_url: "",
		default_free_coins: 300,
		default_cadangan_coins: 100,
		maintenance_mode: false,
		block_unauthorized_client: false,
		client_app_signature: "CS-WEB-APK-2026-SIG"
	};
	const maskedAnon = supabaseAnonKey.length > 16 ? `${supabaseAnonKey.slice(0, 12)}...${supabaseAnonKey.slice(-6)}` : "(Belum dihubungkan ke Supabase)";
	const serverStatusLabel = safeSettings.maintenance_mode ? "Maintenance (Transaksi Client Dibebaskan 0 Coin)" : safeSettings.block_unauthorized_client ? "Blokir Darurat (Validasi Signature Ketat)" : "Aktif (Operasional Normal)";
	const handleCopy = (key, value) => {
		navigator.clipboard?.writeText(value).catch(() => {});
		setCopiedKey(key);
		setTimeout(() => setCopiedKey(null), 2e3);
	};
	const handleDownloadConnector = () => {
		const blob = new Blob([clientConnector_default], { type: "text/typescript;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "clientConnector.ts";
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};
	const handleQuickKillSwitch = async (maintenance, blockUnauth) => {
		if (busyAction) return;
		setBusyAction("killswitch");
		setFeedback(null);
		try {
			await adminToggleKillSwitch(token, maintenance, blockUnauth);
			setFeedback({
				type: "success",
				text: "Status kontrol server berhasil diperbarui."
			});
			await onRefresh();
		} catch (err) {
			onAuthError(err);
		} finally {
			setBusyAction(null);
		}
	};
	const handleToggleClientAccess = async (c) => {
		if (busyAction) return;
		setBusyAction(c.no_wa);
		setFeedback(null);
		try {
			await adminSetClientAccess(token, c.no_wa, !c.is_blocked, !c.is_blocked ? "Diblokir dari menu Koneksi Client" : "");
			setFeedback({
				type: "success",
				text: `Akses client ${formatWhatsAppDisplay(c.no_wa)} ${!c.is_blocked ? "diblokir" : "diaktifkan"}.`
			});
			await onRefresh();
		} catch (err) {
			onAuthError(err);
		} finally {
			setBusyAction(null);
		}
	};
	const handleResetClientEmail = async (c) => {
		if (busyAction) return;
		setBusyAction(`reset:${c.no_wa}`);
		setFeedback(null);
		try {
			await adminResetClientEmail(token, c.no_wa);
			setFeedback({
				type: "success",
				text: `Ikatan email untuk ${formatWhatsAppDisplay(c.no_wa)} berhasil direset. Pelanggan dapat menautkan email baru.`
			});
			await onRefresh();
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Gagal mereset email client.";
			if (msg.includes("UNAUTHORIZED_ADMIN_SESSION")) onAuthError(err);
			else setFeedback({
				type: "error",
				text: msg
			});
		} finally {
			setBusyAction(null);
		}
	};
	const envTemplate = `VITE_SUPABASE_URL="${supabaseUrl || "https://PROJECT_ID.supabase.co"}"
VITE_SUPABASE_ANON_KEY="${supabaseAnonKey || "MASUKKAN_ANON_KEY_PUBLIK_SUPABASE"}"
VITE_SERVER_CODE="${safeSettings.server_code || "SRV-CSH-2026-MAIN"}"
VITE_APP_SIGNATURE="${safeSettings.client_app_signature}"`;
	const usageSnippet = `import { CoinServerConnector } from './lib/clientConnector';

const coinClient = new CoinServerConnector({
  serverCode: import.meta.env.VITE_SERVER_CODE,
  clientAccessKey: import.meta.env.VITE_APP_SIGNATURE,
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
});

// 1. Cek status server & saldo (1 Email = 1 No HP, Bebas Device)
const status = await coinClient.getStatus('081122334455', 'kasir@toko.id');

// 2. Potong 1 Coin saat transaksi atau 50 Coin saat ekspor
await coinClient.consumeTransaction('081122334455', 'TRX-001', 'kasir@toko.id');
await coinClient.consumeExport('081122334455', 'EXP-001', 'kasir@toko.id');`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: `rounded-xl border p-3.5 text-xs font-medium ${feedback.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"}`,
				children: feedback.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-slate-900",
									children: "Identitas & Status Server"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "Kredensial penghubung proyek Client ke Server"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `inline-flex items-center gap-1.5 text-xs font-bold ${safeSettings.maintenance_mode ? "text-red-700" : safeSettings.block_unauthorized_client ? "text-amber-700" : "text-emerald-700"}`,
								children: [safeSettings.maintenance_mode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), safeSettings.maintenance_mode ? "Maintenance (Bebas Coin)" : safeSettings.block_unauthorized_client ? "Blokir Darurat" : "Aktif"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-500",
										children: "Server ID / Kode Server"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 font-mono text-sm font-bold text-slate-900",
										children: safeSettings.server_code || "SRV-CSH-2026-MAIN"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleCopy("srv", safeSettings.server_code || "SRV-CSH-2026-MAIN"),
										className: "inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700",
										children: [copiedKey === "srv" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-emerald-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), "Salin"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 border-t border-slate-200 pt-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-500",
										children: "Client Access Key (Signature Integritas)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 font-mono text-sm font-bold text-blue-700",
										children: safeSettings.client_app_signature
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleCopy("sig", safeSettings.client_app_signature),
										className: "inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700",
										children: [copiedKey === "sig" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-emerald-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), "Salin"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-slate-200 pt-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-500",
										children: "Supabase Project URL"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 truncate font-mono text-xs font-semibold text-slate-800",
										children: supabaseUrl || "Belum diisi di .env (Saat ini mode Preview Server Lokal)"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-slate-200 pt-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-500",
										children: "Supabase Anon Key (Publik)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 font-mono text-xs font-semibold text-slate-800",
										children: maskedAnon
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-slate-800",
								children: [
									"Kontrol Cepat Status Server (",
									serverStatusLabel,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-2 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: Boolean(busyAction),
										onClick: () => handleQuickKillSwitch(false, false),
										className: `min-h-[40px] rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${!safeSettings.maintenance_mode && !safeSettings.block_unauthorized_client ? "bg-emerald-700 text-white" : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`,
										children: "Status: Aktif"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: Boolean(busyAction),
										onClick: () => handleQuickKillSwitch(false, true),
										className: `min-h-[40px] rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${!safeSettings.maintenance_mode && safeSettings.block_unauthorized_client ? "bg-amber-700 text-white" : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`,
										children: "Cek Signature Ketat"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: Boolean(busyAction),
										onClick: () => handleQuickKillSwitch(!safeSettings.maintenance_mode, safeSettings.block_unauthorized_client),
										className: `inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${safeSettings.maintenance_mode ? "bg-blue-700 text-white" : "border border-blue-300 bg-white text-blue-700 hover:bg-blue-50"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-3.5 w-3.5" }), safeSettings.maintenance_mode ? "Maintenance: Aktif (0 Coin)" : "Mode Maintenance (Bebas Coin)"]
									})
								]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-slate-900",
									children: "Konfigurasi .env Proyek Client"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "Salin ke proyek Client Web / Android APK terpisah"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleCopy("env", envTemplate),
								className: "inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap",
								children: [copiedKey === "env" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), "Salin .env Client"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100",
							children: envTemplate
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-bold text-slate-900",
								children: "Contoh Pemanggilan di Kode Client"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleCopy("snippet", usageSnippet),
								className: "inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline",
								children: [copiedKey === "snippet" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), "Salin Contoh"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100",
							children: usageSnippet
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-slate-900",
						children: "Daftar Client Terhubung & Kontrol Akses"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Aktifkan atau blokir akses per nomor HP/WA client secara instan. Client yang diblokir tidak dapat melakukan transaksi maupun order."
					})]
				}), safeClients.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-8 text-center text-xs text-slate-500",
					children: "Belum ada client terhubung."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[680px] text-left text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-slate-200 text-slate-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 pr-4 font-semibold",
									children: "Client (08...) & Nama"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 text-right font-semibold",
									children: "Total Saldo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 text-right font-semibold",
									children: "Unit Server (3 Coin)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 font-semibold",
									children: "Email (Bebas Device)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 font-semibold",
									children: "Sinkronisasi Terakhir"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 font-semibold",
									children: "Status Akses"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 pl-3 text-right font-semibold",
									children: "Kontrol"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-slate-100",
							children: safeClients.map((c) => {
								const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-slate-50/70",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-3 pr-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-bold text-slate-900",
												children: formatWhatsAppDisplay(c.no_wa)
											}), c.customer_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "ml-2 text-slate-500",
												children: ["· ", c.customer_name]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-3 px-3 text-right font-mono tabular-nums font-semibold",
											children: [total, " Coin"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-3 px-3 text-right font-mono tabular-nums text-blue-700",
											children: [c.server_purchase_units, " Unit"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3 px-3",
											children: c.client_email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-slate-700",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3 w-3 text-blue-700" }), c.client_email]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-slate-400",
												children: "Belum tertaut email"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3 px-3 font-mono text-slate-500",
											children: formatJakartaDateTime(c.updated_at)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3 px-3",
											children: c.is_blocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-red-700",
												children: "Diblokir"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 font-semibold text-emerald-700",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), "Aktif"]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3 pl-3 text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "inline-flex items-center justify-end gap-1.5",
												children: [c.client_email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: busyAction === `reset:${c.no_wa}`,
													onClick: () => handleResetClientEmail(c),
													className: "inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50 whitespace-nowrap disabled:opacity-50",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), "Reset Email"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: busyAction === c.no_wa,
													onClick: () => handleToggleClientAccess(c),
													className: `inline-flex min-h-[36px] items-center gap-1 rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${c.is_blocked ? "bg-slate-900 text-white hover:bg-slate-800" : "border border-red-200 text-red-700 hover:bg-red-50"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-3 w-3" }), c.is_blocked ? "Aktifkan Akses" : "Blokir Akses"]
												})]
											})
										})
									]
								}, c.no_wa);
							})
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-5 w-5 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "Kode Modul Penghubung Server ↔ Client (src/lib/clientConnector.ts)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Salin atau unduh modul TypeScript ini untuk langsung dipasang pada proyek aplikasi Client Anda."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleCopy("connector", clientConnector_default),
							className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
							children: [copiedKey === "connector" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), "Salin Kode Modul"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleDownloadConnector,
							className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), "Unduh clientConnector.ts"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "max-h-80 overflow-auto rounded-xl bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100",
					children: clientConnector_default
				})]
			})
		]
	});
};
// src/components/AdminCustomersView.tsx
var AdminCustomersView = ({ token, onAuthError }) => {
	const [customers, setCustomers] = (0, import_react.useState)([]);
	const [stats, setStats] = (0, import_react.useState)(null);
	const [search, setSearch] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("ALL");
	const [offset, setOffset] = (0, import_react.useState)(0);
	const [hasMore, setHasMore] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const [showAddModal, setShowAddModal] = (0, import_react.useState)(false);
	const [newWa, setNewWa] = (0, import_react.useState)("");
	const [newEmail, setNewEmail] = (0, import_react.useState)("");
	const [newName, setNewName] = (0, import_react.useState)("");
	const [newNotes, setNewNotes] = (0, import_react.useState)("");
	const [savingNew, setSavingNew] = (0, import_react.useState)(false);
	const [selectedWa, setSelectedWa] = (0, import_react.useState)(null);
	const [detail, setDetail] = (0, import_react.useState)(null);
	const [detailLoading, setDetailLoading] = (0, import_react.useState)(false);
	const [drawerTab, setDrawerTab] = (0, import_react.useState)("profile");
	const [editName, setEditName] = (0, import_react.useState)("");
	const [editEmail, setEditEmail] = (0, import_react.useState)("");
	const [editNotes, setEditNotes] = (0, import_react.useState)("");
	const [blockReason, setBlockReason] = (0, import_react.useState)("");
	const [adjustBucket, setAdjustBucket] = (0, import_react.useState)("REGULER");
	const [adjustDelta, setAdjustDelta] = (0, import_react.useState)(100);
	const [adjustReason, setAdjustReason] = (0, import_react.useState)("");
	const [unlimitedMonths, setUnlimitedMonths] = (0, import_react.useState)(1);
	const [busyAction, setBusyAction] = (0, import_react.useState)(false);
	const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
	const [deletingCustomer, setDeletingCustomer] = (0, import_react.useState)(false);
	const [showPruneModal, setShowPruneModal] = (0, import_react.useState)(false);
	const [pruningInactive, setPruningInactive] = (0, import_react.useState)(false);
	const [waTarget, setWaTarget] = (0, import_react.useState)(null);
	const [waTemplateId, setWaTemplateId] = (0, import_react.useState)("lengkapi_data");
	const [waFieldName, setWaFieldName] = (0, import_react.useState)("");
	const [waFieldCity, setWaFieldCity] = (0, import_react.useState)("");
	const [waFieldNeed, setWaFieldNeed] = (0, import_react.useState)("");
	const [waMessage, setWaMessage] = (0, import_react.useState)("");
	const [waCopied, setWaCopied] = (0, import_react.useState)(false);
	const loadCustomers = (0, import_react.useCallback)(async (reset = true) => {
		setLoading(true);
		try {
			const res = await adminGetCustomers(token, search, filter, 20, reset ? 0 : offset);
			const list = Array.isArray(res?.customers) ? res.customers : [];
			setStats(res?.stats ?? null);
			if (reset) {
				setCustomers(list);
				setOffset(list.length);
			} else {
				setCustomers((prev) => [...prev, ...list]);
				setOffset((prev) => prev + list.length);
			}
			setHasMore(list.length === 20);
		} catch (err) {
			onAuthError(err);
		} finally {
			setLoading(false);
		}
	}, [
		token,
		search,
		filter,
		offset,
		onAuthError
	]);
	(0, import_react.useEffect)(() => {
		loadCustomers(true);
	}, [filter]);
	const openCustomerDetail = async (noWa) => {
		setSelectedWa(noWa);
		setDrawerTab("profile");
		setDetailLoading(true);
		try {
			const res = await adminGetCustomerDetail(token, noWa);
			setDetail(res);
			setEditName(res?.customer?.customer_name || "");
			setEditEmail(res?.customer?.client_email || "");
			setEditNotes(res?.customer?.customer_notes || "");
			setBlockReason(res?.customer?.block_reason || "");
		} catch (err) {
			onAuthError(err);
		} finally {
			setDetailLoading(false);
		}
	};
	const handleCreateCustomer = async (e) => {
		e.preventDefault();
		const norm = normalizeWhatsApp(newWa);
		if (!norm) {
			setFeedback({
				type: "error",
				text: "Nomor HP/WA tidak valid. Wajib diawali 08 (10-14 digit)."
			});
			return;
		}
		const normEmail = normalizeClientEmail(newEmail);
		if (normEmail === null) {
			setFeedback({
				type: "error",
				text: "Format alamat email tidak valid."
			});
			return;
		}
		setSavingNew(true);
		setFeedback(null);
		try {
			await adminUpsertCustomer(token, norm, newName, newNotes, normEmail);
			setShowAddModal(false);
			setNewWa("");
			setNewEmail("");
			setNewName("");
			setNewNotes("");
			setFeedback({
				type: "success",
				text: `Pelanggan ${formatWhatsAppDisplay(norm)} berhasil ditambahkan.`
			});
			await loadCustomers(true);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Gagal menyimpan pelanggan.";
			if (msg.includes("UNAUTHORIZED_ADMIN_SESSION")) onAuthError(err);
			else setFeedback({
				type: "error",
				text: msg
			});
		} finally {
			setSavingNew(false);
		}
	};
	const handleSaveProfile = async (e) => {
		e.preventDefault();
		if (!selectedWa || busyAction) return;
		const normEmail = normalizeClientEmail(editEmail);
		if (normEmail === null) {
			setFeedback({
				type: "error",
				text: "Format alamat email tidak valid."
			});
			return;
		}
		setBusyAction(true);
		setFeedback(null);
		try {
			await adminUpsertCustomer(token, selectedWa, editName, editNotes, normEmail);
			setFeedback({
				type: "success",
				text: "Profil pelanggan berhasil diperbarui."
			});
			await openCustomerDetail(selectedWa);
			await loadCustomers(true);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Gagal memperbarui profil pelanggan.";
			if (msg.includes("UNAUTHORIZED_ADMIN_SESSION")) onAuthError(err);
			else setFeedback({
				type: "error",
				text: msg
			});
		} finally {
			setBusyAction(false);
		}
	};
	const handleToggleBlock = async (c, customReason = "") => {
		if (busyAction) return;
		setBusyAction(true);
		try {
			await adminToggleClientBlock(token, c.no_wa, !c.is_blocked, !c.is_blocked ? customReason || "Diblokir oleh Admin Server" : "");
			setFeedback({
				type: "success",
				text: `Status pelanggan ${formatWhatsAppDisplay(c.no_wa)} ${!c.is_blocked ? "diblokir" : "diaktifkan kembali"}.`
			});
			if (selectedWa === c.no_wa) await openCustomerDetail(c.no_wa);
			await loadCustomers(true);
		} catch (err) {
			onAuthError(err);
		} finally {
			setBusyAction(false);
		}
	};
	const handleResetEmail = async (noWa) => {
		if (busyAction) return;
		setBusyAction(true);
		setFeedback(null);
		try {
			await adminResetClientEmail(token, noWa);
			setFeedback({
				type: "success",
				text: `Ikatan email untuk ${formatWhatsAppDisplay(noWa)} berhasil direset. Pelanggan dapat menautkan email baru dari perangkat mana pun.`
			});
			if (selectedWa === noWa) await openCustomerDetail(noWa);
			await loadCustomers(true);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Gagal mereset email pelanggan.";
			if (msg.includes("UNAUTHORIZED_ADMIN_SESSION")) onAuthError(err);
			else setFeedback({
				type: "error",
				text: msg
			});
		} finally {
			setBusyAction(false);
		}
	};
	const handleAdjustCoins = async (e) => {
		e.preventDefault();
		if (!selectedWa || busyAction || adjustDelta === 0) return;
		setBusyAction(true);
		try {
			await adminAdjustCustomerCoins(token, selectedWa, adjustBucket, adjustDelta, adjustReason);
			setAdjustReason("");
			setFeedback({
				type: "success",
				text: `Saldo ${adjustBucket} pelanggan disesuaikan (${adjustDelta > 0 ? "+" : ""}${adjustDelta} coin).`
			});
			await openCustomerDetail(selectedWa);
			await loadCustomers(true);
		} catch (err) {
			onAuthError(err);
		} finally {
			setBusyAction(false);
		}
	};
	const handleSetUnlimited = async (clear) => {
		if (!selectedWa || busyAction) return;
		setBusyAction(true);
		try {
			await adminSetCustomerUnlimited(token, selectedWa, unlimitedMonths, clear);
			setFeedback({
				type: "success",
				text: clear ? "Paket Unlimited pelanggan berhasil dicabut." : `Paket Unlimited ${unlimitedMonths} bulan berhasil diaktifkan.`
			});
			await openCustomerDetail(selectedWa);
			await loadCustomers(true);
		} catch (err) {
			onAuthError(err);
		} finally {
			setBusyAction(false);
		}
	};
	const composeWaMessage = (customer, templateId, fieldName, fieldCity, fieldNeed) => {
		const waDisplay = formatWhatsAppDisplay(customer.no_wa);
		const displayName = fieldName.trim() || customer.customer_name || "Bapak/Ibu";
		const total = customer.coin_free + customer.coin_reguler + customer.coin_cadangan;
		const isUnl = Boolean(customer.unlimited_until && new Date(customer.unlimited_until) > /* @__PURE__ */ new Date());
		const cityLine = fieldCity.trim() ? fieldCity.trim() : "[Isi Kota / Cabang]";
		const needLine = fieldNeed.trim() ? fieldNeed.trim() : "Paket Coin / Unlimited yang diminati";
		if (templateId === "lengkapi_data") return [
			`Halo ${displayName}, kami dari Admin Mahika Tech (Server Koin).`,
			`Terima kasih telah mendaftar dengan nomor *${waDisplay}*.`,
			"",
			"Mohon kesediaannya untuk melengkapi data pelanggan berikut agar layanan & aktivasi akun Anda dapat diproses optimal:",
			`1. Nama Lengkap / Nama Usaha : ${fieldName.trim() || "[Isi Nama / Usaha]"}`,
			`2. Kota / Alamat Cabang      : ${cityLine}`,
			"3. Email Aktif               : [Isi Email Anda]",
			`4. Kebutuhan Layanan         : ${needLine}`,
			"",
			"Silakan balas pesan ini dengan data di atas. Terima kasih!"
		].join("\n");
		if (templateId === "info_saldo") return [
			`Halo ${displayName}, berikut informasi akun Mahika Tech (Server Koin) Anda (${waDisplay}):`,
			`- Status Akun : ${customer.is_blocked ? "Diblokir" : isUnl ? "Unlimited Aktif" : "Aktif"}`,
			`- Saldo Free  : ${customer.coin_free} coin`,
			`- Saldo Reguler: ${customer.coin_reguler} coin`,
			`- Saldo Cadangan: ${customer.coin_cadangan} coin`,
			`- Total Saldo : ${total} coin`,
			isUnl && customer.unlimited_until ? `- Masa Unlimited: s/d ${formatJakartaDateTime(customer.unlimited_until)}` : "",
			fieldNeed.trim() ? `\nCatatan Admin: ${fieldNeed.trim()}` : "",
			"",
			"Jika memerlukan top up atau bantuan kendala aplikasi, silakan balas pesan ini."
		].filter(Boolean).join("\n");
		if (templateId === "pengingat_coin") return [
			`Halo ${displayName}, kami informasikan saldo akun Mahika Tech (Server Koin) (${waDisplay}) saat ini tersisa *${total} coin*.`,
			fieldNeed.trim() ? `Rekomendasi: ${fieldNeed.trim()}` : "Agar transaksi dan ekspor tetap berjalan lancar tanpa hambatan besok hari, silakan lakukan pengisian paket Coin atau aktivasi Unlimited melalui menu Pusat Coin di aplikasi.",
			"",
			"Hubungi kami jika membutuhkan bantuan pembayaran atau verifikasi cepat. Terima kasih."
		].join("\n");
		return [`Halo ${displayName} (${waDisplay}),`, fieldNeed.trim() || "Kami dari Admin Mahika Tech (Server Koin). Ada hal yang ingin kami konfirmasikan terkait akun Anda."].join("\n\n");
	};
	const openWaTemplateModal = (customer) => {
		const initialName = customer.customer_name || "";
		const initialCity = "";
		const initialNeed = customer.customer_notes || "";
		const defaultTpl = "lengkapi_data";
		setWaTarget(customer);
		setWaTemplateId(defaultTpl);
		setWaFieldName(initialName);
		setWaFieldCity(initialCity);
		setWaFieldNeed(initialNeed);
		setWaMessage(composeWaMessage(customer, defaultTpl, initialName, initialCity, initialNeed));
		setWaCopied(false);
	};
	const handleWaTemplateChange = (nextTpl) => {
		setWaTemplateId(nextTpl);
		if (waTarget) setWaMessage(composeWaMessage(waTarget, nextTpl, waFieldName, waFieldCity, waFieldNeed));
	};
	const handleWaFieldUpdate = (field, value) => {
		const nextName = field === "name" ? value : waFieldName;
		const nextCity = field === "city" ? value : waFieldCity;
		const nextNeed = field === "need" ? value : waFieldNeed;
		if (field === "name") setWaFieldName(value);
		if (field === "city") setWaFieldCity(value);
		if (field === "need") setWaFieldNeed(value);
		if (waTarget) setWaMessage(composeWaMessage(waTarget, waTemplateId, nextName, nextCity, nextNeed));
	};
	const handleCopyWaMessage = async () => {
		try {
			await navigator.clipboard.writeText(waMessage);
			setWaCopied(true);
			setTimeout(() => setWaCopied(false), 2e3);
		} catch {
			setFeedback({
				type: "error",
				text: "Gagal menyalin pesan ke clipboard."
			});
		}
	};
	const handleConfirmDeleteCustomer = async () => {
		if (!deleteTarget || deletingCustomer) return;
		setDeletingCustomer(true);
		setFeedback(null);
		const targetWa = deleteTarget.no_wa;
		try {
			await adminDeleteCustomer(token, targetWa);
			setDeleteTarget(null);
			if (selectedWa === targetWa) {
				setSelectedWa(null);
				setDetail(null);
			}
			setFeedback({
				type: "success",
				text: `Pelanggan ${formatWhatsAppDisplay(targetWa)} berhasil dihapus permanen.`
			});
			await loadCustomers(true);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Gagal menghapus pelanggan.";
			if (msg.includes("UNAUTHORIZED_ADMIN_SESSION")) onAuthError(err);
			else {
				setFeedback({
					type: "error",
					text: msg
				});
				setDeleteTarget(null);
			}
		} finally {
			setDeletingCustomer(false);
		}
	};
	const handleConfirmPruneInactive = async () => {
		if (pruningInactive) return;
		setPruningInactive(true);
		setFeedback(null);
		try {
			const res = await adminPruneInactiveCustomers(token, 30);
			setShowPruneModal(false);
			if (selectedWa && res.deleted_was.includes(selectedWa)) {
				setSelectedWa(null);
				setDetail(null);
			}
			setFeedback({
				type: "success",
				text: res.deleted_count > 0 ? `${res.deleted_count} pelanggan nonaktif (>30 hari tanpa transaksi) beserta seluruh data di database berhasil dihapus permanen.` : "Tidak ditemukan pelanggan dengan riwayat >30 hari tanpa transaksi."
			});
			await loadCustomers(true);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Gagal menghapus pelanggan nonaktif >30 hari.";
			if (msg.includes("UNAUTHORIZED_ADMIN_SESSION")) onAuthError(err);
			else {
				setFeedback({
					type: "error",
					text: msg
				});
				setShowPruneModal(false);
			}
		} finally {
			setPruningInactive(false);
		}
	};
	const handleExportCsv = () => {
		const header = [
			"No_HP_WA",
			"Nama_Pelanggan",
			"Coin_Free",
			"Coin_Reguler",
			"Coin_Cadangan",
			"Cadangan_Terpakai",
			"Unit_Server_3Coin",
			"Unlimited_Until",
			"Stop_Next_Day",
			"Diblokir",
			"Email_Terhubung",
			"Catatan"
		];
		const rows = customers.map((c) => [
			c.no_wa,
			`"${(c.customer_name || "").replace(/"/g, "\"\"")}"`,
			c.coin_free,
			c.coin_reguler,
			c.coin_cadangan,
			c.cadangan_terpakai,
			c.server_purchase_units,
			c.unlimited_until || "-",
			c.stop_next_day ? "YA" : "TIDAK",
			c.is_blocked ? "YA" : "TIDAK",
			`"${(c.client_email || "-").replace(/"/g, "\"\"")}"`,
			`"${(c.customer_notes || "").replace(/"/g, "\"\"")}"`
		]);
		const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `pelanggan_coinserver_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFilter("ALL"),
						className: `flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${filter === "ALL" ? "border-blue-600 ring-2 ring-blue-600/15 bg-blue-50/30" : "border-slate-200/90 hover:border-slate-300"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-[11px] font-semibold text-slate-500",
							children: "Total Pelanggan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-lg font-extrabold leading-none tabular-nums text-slate-900",
								children: stats?.total_customers ?? 0
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-[10px] font-medium text-slate-400",
								children: "terdaftar"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFilter("UNLIMITED"),
						className: `flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${filter === "UNLIMITED" ? "border-blue-600 ring-2 ring-blue-600/15 bg-blue-50/30" : "border-slate-200/90 hover:border-slate-300"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-[11px] font-semibold text-slate-500",
							children: "Unlimited Aktif"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-lg font-extrabold leading-none tabular-nums text-blue-700",
								children: stats?.active_unlimited ?? 0
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-[10px] font-medium text-slate-400",
								children: "paket aktif"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFilter("LOW_COIN"),
						className: `flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${filter === "LOW_COIN" ? "border-amber-600 ring-2 ring-amber-600/15 bg-amber-50/30" : "border-slate-200/90 hover:border-slate-300"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-[11px] font-semibold text-slate-500",
							children: "Saldo Menipis"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-lg font-extrabold leading-none tabular-nums text-amber-700",
								children: stats?.low_coin_count ?? 0
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-[10px] font-medium text-slate-400",
								children: "≤15 coin"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFilter("BLOCKED"),
						className: `flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${filter === "BLOCKED" ? "border-red-600 ring-2 ring-red-600/15 bg-red-50/30" : "border-slate-200/90 hover:border-slate-300"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-[11px] font-semibold text-slate-500",
							children: "Diblokir"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-lg font-extrabold leading-none tabular-nums text-red-600",
								children: stats?.blocked_count ?? 0
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-[10px] font-medium text-slate-400",
								children: "akses ditahan"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-2 flex w-full flex-col justify-between gap-1 rounded-xl border border-slate-200/90 bg-white px-3 py-2 sm:col-span-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-[11px] font-semibold text-slate-500",
							children: "Total Unit (3 Coin)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-lg font-extrabold leading-none tabular-nums text-slate-900",
								children: stats?.total_server_units ?? 0
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-[10px] font-medium text-slate-400",
								children: "unit alokasi"
							})]
						})]
					})
				]
			}),
			feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: `rounded-xl border p-3.5 text-xs font-medium ${feedback.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"}`,
				children: feedback.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "Manajemen Pelanggan Terpadu"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Kelola profil pelanggan (format 08), sesuaikan coin manual teraudit, aktivasi unlimited, dan kontrol blokir."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleExportCsv,
									disabled: customers.length === 0,
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), "Ekspor CSV"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowPruneModal(true),
									disabled: pruningInactive,
									title: "Hapus otomatis pelanggan yang >30 hari tidak ada transaksi/penggunaan koin dan tidak terhubung paket Unlimited",
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), "Hapus >30 Hari Nonaktif"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowAddModal(true),
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-3.5 w-3.5" }), "Tambah Pelanggan"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 md:flex-row md:items-center md:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								loadCustomers(true);
							},
							className: "flex flex-1 items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1 max-w-md",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: search,
										onChange: (e) => setSearch(e.target.value),
										placeholder: "Cari no. HP (08...), email, nama, atau catatan...",
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "min-h-[42px] rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap",
									children: "Cari"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => loadCustomers(true),
									className: "inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0",
									"aria-label": "Segarkan daftar pelanggan",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${loading ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: "Reload"
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1",
							children: [
								{
									id: "ALL",
									label: "Semua"
								},
								{
									id: "ACTIVE",
									label: "Aktif"
								},
								{
									id: "UNLIMITED",
									label: "Unlimited"
								},
								{
									id: "LOW_COIN",
									label: "Saldo <=15"
								},
								{
									id: "STOP_NEXT_DAY",
									label: "Stop Besok"
								},
								{
									id: "BLOCKED",
									label: "Diblokir"
								}
							].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFilter(f.id),
								className: `min-h-[34px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${filter === f.id ? "bg-blue-700 text-white" : "text-slate-600 hover:text-slate-900"}`,
								children: f.label
							}, f.id))
						})]
					}),
					customers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-dashed border-slate-200 py-10 text-center text-xs text-slate-500",
						children: "Tidak ada pelanggan yang cocok dengan filter pencarian."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3 md:hidden",
						children: customers.map((c) => {
							const isUnl = Boolean(c.unlimited_until && new Date(c.unlimited_until) > /* @__PURE__ */ new Date());
							const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-slate-200 bg-white p-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "truncate text-sm font-bold text-slate-900",
												children: c.customer_name || "Tanpa Nama"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-mono text-xs font-semibold text-blue-700",
												children: formatWhatsAppDisplay(c.no_wa)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `shrink-0 text-xs font-bold ${c.is_blocked ? "text-red-700" : isUnl ? "text-blue-700" : c.stop_next_day || total <= 15 ? "text-amber-700" : "text-emerald-700"}`,
											children: c.is_blocked ? "Diblokir" : isUnl ? "Unlimited" : c.stop_next_day ? "Stop Besok" : total <= 15 ? `Menipis (${total})` : "Aktif"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-4 gap-2 rounded-xl bg-slate-50 px-3 py-2 text-center font-mono",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-sans text-slate-500",
												children: "Free"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold tabular-nums text-slate-900",
												children: c.coin_free
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-sans text-slate-500",
												children: "Reguler"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold tabular-nums text-blue-700",
												children: c.coin_reguler
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-sans text-slate-500",
												children: "Cadangan"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold tabular-nums text-slate-900",
												children: c.coin_cadangan
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-sans text-slate-500",
												children: "Unit"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold tabular-nums text-slate-700",
												children: c.server_purchase_units
											})] })
										]
									}),
									c.customer_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "line-clamp-1 text-[11px] text-slate-500",
										children: c.customer_notes
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 text-[11px] text-slate-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex min-w-0 items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3 w-3 shrink-0 text-slate-400" }), c.client_email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate font-mono font-semibold text-slate-700",
												children: c.client_email
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Belum tertaut email · Bebas Device" })]
										}), c.client_email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: busyAction,
											onClick: () => handleResetEmail(c.no_wa),
											className: "inline-flex shrink-0 items-center gap-1 font-semibold text-blue-700 hover:underline disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), "Reset"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 pt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openCustomerDetail(c.no_wa),
												className: "inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-3.5 w-3.5" }), "Kelola"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openWaTemplateModal(c),
												className: "inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
												"aria-label": `Kirim WA ke ${formatWhatsAppDisplay(c.no_wa)}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5 text-emerald-700" }), "WA"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleToggleBlock(c),
												className: `inline-flex min-h-[40px] items-center justify-center rounded-xl px-3 py-2 text-xs font-semibold ${c.is_blocked ? "bg-slate-900 text-white" : "border border-amber-200 text-amber-800 hover:bg-amber-50"}`,
												"aria-label": c.is_blocked ? "Buka blokir" : "Blokir",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-3.5 w-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setDeleteTarget(c),
												className: "inline-flex min-h-[40px] items-center justify-center rounded-xl border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50",
												"aria-label": `Hapus pelanggan ${formatWhatsAppDisplay(c.no_wa)}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
											})
										]
									})
								]
							}, c.no_wa);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden overflow-x-auto md:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-[820px] text-left text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-slate-200 text-slate-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 pr-4 font-semibold",
										children: "Pelanggan & No. HP (08)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right font-semibold",
										children: "Free"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right font-semibold",
										children: "Reguler"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right font-semibold",
										children: "Cadangan"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right font-semibold",
										children: "Hutang Cad."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right font-semibold",
										children: "Unit (3 Coin)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 font-semibold",
										children: "Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 pl-3 text-right font-semibold",
										children: "Aksi"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-100",
								children: customers.map((c) => {
									const isUnl = Boolean(c.unlimited_until && new Date(c.unlimited_until) > /* @__PURE__ */ new Date());
									const total = c.coin_free + c.coin_reguler + c.coin_cadangan;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-slate-50/70",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 pr-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-semibold text-slate-900",
														children: c.customer_name || "Tanpa Nama"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-mono text-xs text-blue-700",
														children: formatWhatsAppDisplay(c.no_wa)
													}),
													c.customer_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-0.5 max-w-xs truncate text-[11px] text-slate-500",
														children: c.customer_notes
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3 w-3 shrink-0 text-slate-400" }), c.client_email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-mono text-slate-600",
															children: c.client_email
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Belum tertaut email · Bebas Device" })]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-3 text-right font-mono tabular-nums",
												children: c.coin_free
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-3 text-right font-mono tabular-nums font-semibold text-blue-700",
												children: c.coin_reguler
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-3 text-right font-mono tabular-nums",
												children: c.coin_cadangan
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-3 text-right font-mono tabular-nums text-amber-700",
												children: c.cadangan_terpakai
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 px-3 text-right font-mono tabular-nums",
												children: [
													c.server_purchase_units,
													" (",
													c.used_coin_accumulator,
													"/3)"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-3",
												children: c.is_blocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-red-700",
													children: "Diblokir"
												}) : isUnl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-blue-700",
													children: "Unlimited"
												}) : c.stop_next_day ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-amber-700",
													children: "Stop Besok"
												}) : total <= 15 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold text-amber-700",
													children: [
														"Menipis (",
														total,
														")"
													]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-emerald-700",
													children: "Aktif"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 pl-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-end gap-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => openCustomerDetail(c.no_wa),
															className: "inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-blue-700 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-3 w-3" }), "Kelola"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => openWaTemplateModal(c),
															className: "inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap",
															title: "Templat Pesan WhatsApp Pelanggan",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3 w-3 text-emerald-700" }), "WA"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => handleToggleBlock(c),
															className: `inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${c.is_blocked ? "bg-slate-900 text-white hover:bg-slate-800" : "border border-amber-200 text-amber-800 hover:bg-amber-50"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-3 w-3" }), c.is_blocked ? "Buka" : "Blokir"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => setDeleteTarget(c),
															className: "inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap",
															title: "Hapus Pelanggan",
															"aria-label": `Hapus pelanggan ${formatWhatsAppDisplay(c.no_wa)}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }), "Hapus"]
														})
													]
												})
											})
										]
									}, c.no_wa);
								})
							})]
						})
					})] }),
					hasMore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center pt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => loadCustomers(false),
							disabled: loading,
							className: "min-h-[40px] rounded-xl border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
							children: loading ? "Memuat..." : "Muat 20 Pelanggan Berikutnya"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: showAddModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				className: "fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4",
				onClick: (e) => {
					if (e.target === e.currentTarget && !savingNew) setShowAddModal(false);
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
						duration: .16,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold text-slate-900",
								children: "Tambah Pelanggan Baru"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowAddModal(false),
								className: "flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleCreateCustomer,
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-semibold text-slate-700",
									children: "Nomor HP / WA (Format 08xxxxxxxxxx)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									required: true,
									value: newWa,
									onChange: (e) => setNewWa(e.target.value),
									placeholder: "081234567890",
									className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-semibold text-slate-700",
									children: "Email Client (Opsional · 1 Email = 1 No HP)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									value: newEmail,
									onChange: (e) => setNewEmail(e.target.value),
									placeholder: "kasir@toko.id",
									className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-semibold text-slate-700",
									children: "Nama Pelanggan / Usaha"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: newName,
									onChange: (e) => setNewName(e.target.value),
									placeholder: "Contoh: Toko Berkah Mandiri",
									className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-semibold text-slate-700",
									children: "Catatan Internal CRM"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									value: newNotes,
									onChange: (e) => setNewNotes(e.target.value),
									placeholder: "Wilayah, PIC, atau keterangan langganan",
									className: "w-full rounded-xl border border-slate-300 p-3 text-sm"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-end gap-2 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowAddModal(false),
										className: "min-h-[40px] rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700",
										children: "Batal"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: savingNew,
										className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), savingNew ? "Menyimpan..." : "Simpan Pelanggan"]
									})]
								})
							]
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: selectedWa && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				className: "fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4",
				onClick: (e) => {
					if (e.target === e.currentTarget && !busyAction) {
						setSelectedWa(null);
						setDetail(null);
					}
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
						duration: .16,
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
							className: "flex items-center justify-between border-b border-slate-200 px-5 py-3.5 sm:px-6 sm:py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-base font-bold text-slate-900",
								children: ["Kelola Pelanggan · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-blue-700",
									children: formatWhatsAppDisplay(selectedWa)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: detail?.customer.customer_name || "Pelanggan Terdaftar"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setSelectedWa(null);
									setDetail(null);
								},
								className: "flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1 border-b border-slate-200 bg-slate-50 px-6 py-2",
							children: [
								{
									id: "profile",
									label: "Profil & Blokir"
								},
								{
									id: "coins",
									label: "Saldo Coin & Unlimited"
								},
								{
									id: "history",
									label: "Order & Riwayat Log"
								}
							].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDrawerTab(t.id),
								className: `min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${drawerTab === t.id ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`,
								children: t.label
							}, t.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto p-6",
							children: detailLoading || !detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-10 text-center text-xs text-slate-500",
								children: "Memuat detail pelanggan..."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								drawerTab === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											onSubmit: handleSaveProfile,
											className: "space-y-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "mb-1 block text-xs font-semibold text-slate-700",
													children: "Email Terhubung (1 Email = 1 No HP · Bebas Device)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "email",
													value: editEmail,
													onChange: (e) => setEditEmail(e.target.value),
													placeholder: "Kosongkan untuk melepas ikatan email",
													className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "mb-1 block text-xs font-semibold text-slate-700",
													children: "Nama Pelanggan / Toko"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editName,
													onChange: (e) => setEditName(e.target.value),
													className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "mb-1 block text-xs font-semibold text-slate-700",
													children: "Catatan CRM"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													rows: 3,
													value: editNotes,
													onChange: (e) => setEditNotes(e.target.value),
													className: "w-full rounded-xl border border-slate-300 p-3 text-sm"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													disabled: busyAction,
													className: "min-h-[42px] rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800",
													children: "Simpan Profil Pelanggan"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "mt-0.5 h-4 w-4 shrink-0 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-slate-900",
															children: "Kebijakan Akun (1 Email = 1 No HP · Bebas Device)"
														}), detail.customer.client_email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "mt-0.5 break-all font-mono text-[11px] text-slate-700",
															children: [
																"Terhubung ke: ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: detail.customer.client_email }),
																detail.customer.email_bound_at ? ` · sejak ${formatJakartaDateTime(detail.customer.email_bound_at)}` : ""
															]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-0.5 text-[11px] text-slate-500",
															children: "Belum tertaut email. Otomatis mengikat email pertama saat client login/sinkron, bebas dipakai di perangkat mana pun."
														})]
													})]
												}), detail.customer.client_email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: busyAction,
													onClick: () => handleResetEmail(detail.customer.no_wa),
													className: "inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 disabled:opacity-50",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), "Reset Email"]
												})]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-red-200 bg-red-50/50 p-4 space-y-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-bold text-red-950",
													children: "Kontrol Akses & Blokir Pelanggan"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: blockReason,
													onChange: (e) => setBlockReason(e.target.value),
													placeholder: "Alasan blokir (opsional, tampil ke client jika diblokir)",
													className: "min-h-[40px] w-full rounded-xl border border-red-200 bg-white px-3 text-xs"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busyAction,
															onClick: () => handleToggleBlock(detail.customer, blockReason),
															className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white ${detail.customer.is_blocked ? "bg-slate-900 hover:bg-slate-800" : "bg-amber-600 hover:bg-amber-700"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-3.5 w-3.5" }), detail.customer.is_blocked ? "Aktifkan Kembali" : "Blokir Pelanggan"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busyAction,
															onClick: () => setDeleteTarget(detail.customer),
															className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), "Hapus Pelanggan"]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => openWaTemplateModal(detail.customer),
														className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5 text-emerald-700" }), "Templat WA"]
													})]
												})
											]
										})
									]
								}),
								drawerTab === "coins" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-3 gap-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl border border-slate-200 bg-slate-50 p-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-slate-500",
														children: "Coin Free"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 font-mono text-xl font-bold text-slate-900",
														children: detail.customer.coin_free
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl border border-slate-200 bg-slate-50 p-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-slate-500",
														children: "Coin Reguler"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 font-mono text-xl font-bold text-blue-700",
														children: detail.customer.coin_reguler
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl border border-slate-200 bg-slate-50 p-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-slate-500",
														children: "Coin Cadangan"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 font-mono text-xl font-bold text-slate-900",
														children: detail.customer.coin_cadangan
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											onSubmit: handleAdjustCoins,
											className: "space-y-3 rounded-xl border border-slate-200 p-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 text-xs font-bold text-slate-900",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "h-4 w-4 text-blue-700" }), "Penyesuaian Coin Manual (Tercatat di Log Audit)"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-1 gap-3 sm:grid-cols-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
															value: adjustBucket,
															onChange: (e) => setAdjustBucket(e.target.value),
															className: "min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "REGULER",
																	children: "Coin Reguler"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "FREE",
																	children: "Coin Free"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "CADANGAN",
																	children: "Coin Cadangan"
																})
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															value: adjustDelta,
															onChange: (e) => setAdjustDelta(Number(e.target.value)),
															placeholder: "+100 atau -50",
															className: "min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs font-mono"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															value: adjustReason,
															onChange: (e) => setAdjustReason(e.target.value),
															placeholder: "Alasan (misal: Bonus / Koreksi)",
															className: "min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs"
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													disabled: busyAction || adjustDelta === 0,
													className: "min-h-[40px] rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50",
													children: "Terapkan Penyesuaian Coin"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-3 rounded-xl border border-blue-200 bg-blue-50/40 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 text-xs font-bold text-slate-900",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Infinity$1, { className: "h-4 w-4 text-blue-700" }), "Manajemen Paket Unlimited"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-xs text-blue-700",
													children: detail.customer.unlimited_until && new Date(detail.customer.unlimited_until) > /* @__PURE__ */ new Date() ? `Aktif s/d ${formatJakartaDateTime(detail.customer.unlimited_until)}` : "Tidak Aktif"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
														value: unlimitedMonths,
														onChange: (e) => setUnlimitedMonths(Number(e.target.value)),
														className: "min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																value: 1,
																children: "+1 Bulan Unlimited"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																value: 3,
																children: "+3 Bulan Unlimited"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																value: 6,
																children: "+6 Bulan Unlimited"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																value: 12,
																children: "+12 Bulan (1 Tahun)"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: busyAction,
														onClick: () => handleSetUnlimited(false),
														className: "min-h-[40px] rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800",
														children: "Aktifkan / Perpanjang"
													}),
													detail.customer.unlimited_until && new Date(detail.customer.unlimited_until) > /* @__PURE__ */ new Date() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: busyAction,
														onClick: () => handleSetUnlimited(true),
														className: "min-h-[40px] rounded-xl border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50",
														children: "Cabut Unlimited"
													})
												]
											})]
										})
									]
								}),
								drawerTab === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "mb-2 text-xs font-bold text-slate-900",
										children: "10 Order Terakhir"
									}), detail.orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "Belum ada order dari pelanggan ini."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-slate-100 rounded-xl border border-slate-200",
										children: detail.orders.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between px-3.5 py-2.5 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono font-bold text-slate-900",
													children: o.order_code
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mx-1.5 text-slate-300",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-700",
													children: o.package_name
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-slate-600",
													children: o.amount_idr > 0 ? formatIDR(o.amount_idr) : "Nego"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-bold text-blue-700",
													children: [o.status === "APPROVED" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3 text-emerald-700" }), o.status]
												})]
											})]
										}, o.id))
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "mb-2 text-xs font-bold text-slate-900",
										children: "20 Mutasi Coin Terakhir"
									}), detail.logs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "Belum ada log mutasi."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-slate-100 rounded-xl border border-slate-200",
										children: detail.logs.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between px-3.5 py-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-slate-800",
													children: l.tipe_mutasi
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mx-1.5 text-slate-300",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-slate-500",
													children: l.referensi_kode
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 font-mono",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: l.perubahan_coin > 0 ? "font-semibold text-emerald-700" : l.perubahan_coin < 0 ? "font-semibold text-red-700" : "text-blue-700",
													children: l.perubahan_coin > 0 ? `+${l.perubahan_coin}` : l.perubahan_coin
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-500",
													children: ["Saldo: ", l.saldo_setelah]
												})]
											})]
										}, l.id))
									})] })]
								})
							] })
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: waTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				className: "fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4",
				onClick: (e) => {
					if (e.target === e.currentTarget) setWaTarget(null);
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
						duration: .16,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-slate-200 px-5 py-3.5 sm:px-6 sm:py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold text-slate-900",
								children: "Templat Pesan WhatsApp"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500",
								children: [
									waTarget.customer_name || "Pelanggan",
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-blue-700",
										children: formatWhatsAppDisplay(waTarget.no_wa)
									})
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setWaTarget(null),
								className: "flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100",
								"aria-label": "Tutup modal WhatsApp",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 space-y-4 overflow-y-auto p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-1.5 text-xs font-semibold text-slate-700",
									children: "Pilih Jenis Templat"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1",
									children: [
										{
											id: "lengkapi_data",
											label: "Lengkapi Data"
										},
										{
											id: "info_saldo",
											label: "Info Saldo"
										},
										{
											id: "pengingat_coin",
											label: "Pengingat Coin"
										},
										{
											id: "custom",
											label: "Pesan Bebas"
										}
									].map((tpl) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleWaTemplateChange(tpl.id),
										className: `min-h-[34px] flex-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${waTemplateId === tpl.id ? "bg-blue-700 text-white" : "text-slate-600 hover:text-slate-900"}`,
										children: tpl.label
									}, tpl.id))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mb-1 block text-[11px] font-semibold text-slate-700",
										children: "Nama / Usaha Pelanggan"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: waFieldName,
										onChange: (e) => handleWaFieldUpdate("name", e.target.value),
										placeholder: "Contoh: Toko Berkah Jaya",
										className: "min-h-[38px] w-full rounded-xl border border-slate-300 px-3 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mb-1 block text-[11px] font-semibold text-slate-700",
										children: "Kota / Cabang (Opsional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: waFieldCity,
										onChange: (e) => handleWaFieldUpdate("city", e.target.value),
										placeholder: "Contoh: Surabaya / Cabang Timur",
										className: "min-h-[38px] w-full rounded-xl border border-slate-300 px-3 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-[11px] font-semibold text-slate-700",
									children: "Data / Kebutuhan yang Diisikan ke Pesan"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: waFieldNeed,
									onChange: (e) => handleWaFieldUpdate("need", e.target.value),
									placeholder: "Contoh: Paket 1.200 Coin atau Unlimited 3 Bulan",
									className: "min-h-[38px] w-full rounded-xl border border-slate-300 px-3 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-1 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-slate-700",
										children: "Pratinjau & Edit Pesan WhatsApp"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setWaMessage(composeWaMessage(waTarget, waTemplateId, waFieldName, waFieldCity, waFieldNeed)),
										className: "text-[11px] font-semibold text-blue-700 hover:underline",
										children: "Reset Templat"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 8,
									value: waMessage,
									onChange: (e) => setWaMessage(e.target.value),
									className: "w-full rounded-xl border border-slate-300 p-3 text-xs leading-relaxed text-slate-800 focus:border-blue-700 focus:outline-none"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleCopyWaMessage,
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap",
								children: waCopied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-700" }), "Pesan Tersalin"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), "Salin Pesan"] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openExternalWhatsApp(buildWhatsAppLink(waTarget.no_wa, waMessage)),
								disabled: !waMessage.trim(),
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" }),
									"Kirim WhatsApp",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })
								]
							})]
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: deleteTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				className: "fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4",
				onClick: (e) => {
					if (e.target === e.currentTarget && !deletingCustomer) setDeleteTarget(null);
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
						duration: .16,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-bold text-slate-900",
										children: "Hapus Pelanggan Permanen?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs leading-relaxed text-slate-600",
										children: [
											"Anda akan menghapus data pelanggan",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-900",
												children: deleteTarget.customer_name || "Tanpa Nama"
											}),
											" ",
											"(",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-semibold text-blue-700",
												children: formatWhatsAppDisplay(deleteTarget.no_wa)
											}),
											")."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-medium text-red-800",
										children: [
											"Seluruh saldo coin (",
											deleteTarget.coin_free + deleteTarget.coin_reguler + deleteTarget.coin_cadangan,
											" coin), riwayat order, dan log mutasi pelanggan ini akan ikut terhapus permanen dan tidak dapat dikembalikan."
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deletingCustomer,
								onClick: () => setDeleteTarget(null),
								className: "min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
								children: "Batal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: deletingCustomer,
								onClick: handleConfirmDeleteCustomer,
								className: "inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), deletingCustomer ? "Menghapus..." : "Ya, Hapus Permanen"]
							})]
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: showPruneModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				className: "fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4",
				onClick: (e) => {
					if (e.target === e.currentTarget && !pruningInactive) setShowPruneModal(false);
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
						duration: .16,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-bold text-slate-900",
										children: "Hapus Pelanggan Nonaktif (>30 Hari)?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs leading-relaxed text-slate-600",
										children: [
											"Sistem akan memindai database dan menghapus otomatis semua pelanggan yang sudah terdaftar lebih dari ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "30 hari" }),
											", tidak memiliki transaksi atau penggunaan koin, serta ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "tidak terhubung ke paket Unlimited" }),
											" dalam 30 hari terakhir."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-medium text-red-800",
										children: "Seluruh data di database untuk pelanggan tersebut (profil pelanggan, saldo coin, riwayat order, dan log mutasi) ikut terhapus permanen."
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: pruningInactive,
								onClick: () => setShowPruneModal(false),
								className: "min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
								children: "Batal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: pruningInactive,
								onClick: handleConfirmPruneInactive,
								className: "inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), pruningInactive ? "Memproses..." : "Hapus Pelanggan >30 Hari"]
							})]
						})
					]
				})
			}) })
		]
	});
};
// src/components/OrderAnalyticsChart.tsx
function formatCompactIdr(amount) {
	if (amount <= 0) return "0";
	if (amount >= 1e6) {
		const val = amount / 1e6;
		return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)}jt`;
	}
	if (amount >= 1e3) return `${Math.round(amount / 1e3)}rb`;
	return String(amount);
}
var OrderAnalyticsChart = ({ weeklyOrders, monthlyOrders }) => {
	const [granularity, setGranularity] = (0, import_react.useState)("weekly");
	const [metricMode, setMetricMode] = (0, import_react.useState)("orders");
	const [hoveredIdx, setHoveredIdx] = (0, import_react.useState)(null);
	const [pinnedIdx, setPinnedIdx] = (0, import_react.useState)(null);
	const safeWeekly = (0, import_react.useMemo)(() => Array.isArray(weeklyOrders) ? weeklyOrders : [], [weeklyOrders]);
	const safeMonthly = (0, import_react.useMemo)(() => Array.isArray(monthlyOrders) ? monthlyOrders : [], [monthlyOrders]);
	const buckets = granularity === "weekly" ? safeWeekly : safeMonthly;
	const activeIndex = (0, import_react.useMemo)(() => {
		if (buckets.length === 0) return null;
		if (hoveredIdx !== null && buckets[hoveredIdx]) return hoveredIdx;
		if (pinnedIdx !== null && buckets[pinnedIdx]) return pinnedIdx;
		return buckets.length - 1;
	}, [
		buckets,
		hoveredIdx,
		pinnedIdx
	]);
	const activeBucket = activeIndex !== null ? buckets[activeIndex] ?? null : null;
	const SVG_W = 800;
	const SVG_H = 290;
	const PAD_L = metricMode === "revenue" ? 54 : 38;
	const PLOT_W = SVG_W - PAD_L - 22;
	const PLOT_H = 218;
	const yAxisMax = (0, import_react.useMemo)(() => {
		if (metricMode === "revenue") {
			const rawMax = Math.max(1e5, ...buckets.map((b) => b.revenue_idr || 0));
			const magnitude = Math.pow(10, Math.floor(Math.log10(rawMax)));
			const normalized = rawMax / magnitude;
			let nice = 1;
			if (normalized <= 1.2) nice = 1.2;
			else if (normalized <= 2) nice = 2;
			else if (normalized <= 4) nice = 4;
			else if (normalized <= 8) nice = 8;
			else nice = 10;
			return Math.ceil(nice * magnitude / 4) * 4;
		}
		const rawMax = Math.max(4, ...buckets.map((b) => b.total));
		return Math.ceil(rawMax / 4) * 4;
	}, [buckets, metricMode]);
	const yTicks = (0, import_react.useMemo)(() => {
		return [
			0,
			.25,
			.5,
			.75,
			1
		].map((ratio) => {
			const value = Math.round(yAxisMax * ratio);
			const y = 248 - ratio * PLOT_H;
			return {
				value,
				label: metricMode === "revenue" ? formatCompactIdr(value) : String(value),
				y
			};
		});
	}, [
		yAxisMax,
		PLOT_H,
		metricMode
	]);
	const slotWidth = buckets.length > 0 ? PLOT_W / buckets.length : PLOT_W;
	const barWidth = metricMode === "revenue" ? Math.min(34, Math.max(16, Math.floor(slotWidth * .42))) : Math.min(20, Math.max(10, Math.floor(slotWidth * .23)));
	const barGap = 4;
	const getY = (val) => 248 - Math.max(0, val) / yAxisMax * PLOT_H;
	const trendPoints = (0, import_react.useMemo)(() => {
		return buckets.map((b, i) => {
			const cx = PAD_L + i * slotWidth + slotWidth / 2;
			const metricVal = metricMode === "revenue" ? b.revenue_idr : b.total;
			return {
				x: cx,
				y: getY(metricVal),
				value: metricVal
			};
		});
	}, [
		buckets,
		slotWidth,
		yAxisMax,
		metricMode,
		PAD_L
	]);
	const smoothLinePath = (0, import_react.useMemo)(() => {
		if (trendPoints.length === 0) return "";
		if (trendPoints.length === 1) return `M ${trendPoints[0].x} ${trendPoints[0].y}`;
		let d = `M ${trendPoints[0].x.toFixed(1)} ${trendPoints[0].y.toFixed(1)}`;
		for (let i = 0; i < trendPoints.length - 1; i++) {
			const p0 = trendPoints[i];
			const p1 = trendPoints[i + 1];
			const midX = ((p0.x + p1.x) / 2).toFixed(1);
			d += ` C ${midX} ${p0.y.toFixed(1)}, ${midX} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
		}
		return d;
	}, [trendPoints]);
	const areaPath = (0, import_react.useMemo)(() => {
		if (!smoothLinePath || trendPoints.length === 0) return "";
		const baseY = 248 .toFixed(1);
		const first = trendPoints[0];
		const last = trendPoints[trendPoints.length - 1];
		return `${smoothLinePath} L ${last.x.toFixed(1)} ${baseY} L ${first.x.toFixed(1)} ${baseY} Z`;
	}, [
		smoothLinePath,
		trendPoints,
		PLOT_H
	]);
	const handleGranularityChange = (next) => {
		setGranularity(next);
		setHoveredIdx(null);
		setPinnedIdx(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Grafik Order Mingguan dan Bulanan",
		className: "overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-nowrap items-center justify-between gap-1.5 overflow-x-auto border-b border-slate-100 px-3 py-2 sm:justify-end sm:gap-2 sm:px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "group",
				"aria-label": "Mode Metrik Grafik",
				className: "inline-flex shrink-0 items-center rounded-lg border border-slate-200/90 bg-slate-100/85 p-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setMetricMode("orders"),
					className: `inline-flex h-[28px] items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 sm:px-2.5 ${metricMode === "orders" ? "bg-slate-900 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-3 w-3 shrink-0" }), "Order"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setMetricMode("revenue"),
					className: `inline-flex h-[28px] items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 sm:px-2.5 ${metricMode === "revenue" ? "bg-slate-900 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "h-3 w-3 shrink-0" }), "Omzet"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "tablist",
				"aria-label": "Periode Grafik Order",
				className: "inline-flex shrink-0 items-center rounded-lg border border-slate-200/90 bg-slate-100/85 p-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					"aria-selected": granularity === "weekly",
					onClick: () => handleGranularityChange("weekly"),
					className: `inline-flex h-[28px] items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 sm:px-2.5 ${granularity === "weekly" ? "bg-white text-blue-700 shadow-xs ring-1 ring-slate-200/70" : "text-slate-600 hover:text-slate-900"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-3 w-3 shrink-0" }), "Per Minggu"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					"aria-selected": granularity === "monthly",
					onClick: () => handleGranularityChange("monthly"),
					className: `inline-flex h-[28px] items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 sm:px-2.5 ${granularity === "monthly" ? "bg-white text-blue-700 shadow-xs ring-1 ring-slate-200/70" : "text-slate-600 hover:text-slate-900"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-3 w-3 shrink-0" }), "Per Bulan"]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 sm:p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative w-full overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: `0 0 ${SVG_W} ${SVG_H}`,
					className: "h-auto min-w-[540px] w-full select-none",
					role: "img",
					"aria-label": `Grafik ${metricMode === "revenue" ? "omzet" : "order"} ${granularity === "weekly" ? "mingguan" : "bulanan"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "csExecAreaGrad",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: "#1D4ED8",
										stopOpacity: "0.18"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "70%",
										stopColor: "#3B82F6",
										stopOpacity: "0.04"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "#1D4ED8",
										stopOpacity: "0.0"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "csExecRevAreaGrad",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#0F172A",
									stopOpacity: "0.16"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#0F172A",
									stopOpacity: "0.0"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "csApprovedBarGrad",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#1D4ED8"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#3B82F6"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "csRevenueBarGrad",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#0F172A"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#1E3A8A"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "csPendingBarGrad",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#DC2626"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#F87171"
								})]
							})
						] }),
						yTicks.map((tick) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: PAD_L,
							y1: tick.y,
							x2: 778,
							y2: tick.y,
							stroke: tick.value === 0 ? "#CBD5E1" : "#E2E8F0",
							strokeDasharray: tick.value === 0 ? void 0 : "4 4",
							strokeWidth: "1"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: PAD_L - 10,
							y: tick.y + 4,
							textAnchor: "end",
							className: "fill-slate-400 font-mono text-[10.5px]",
							children: tick.label
						})] }, tick.value)),
						areaPath && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: areaPath,
							fill: metricMode === "revenue" ? "url(#csExecRevAreaGrad)" : "url(#csExecAreaGrad)"
						}),
						buckets.map((bucket, idx) => {
							const slotX = PAD_L + idx * slotWidth;
							const centerX = slotX + slotWidth / 2;
							const isActive = activeIndex === idx;
							const baseBottom = 248;
							if (metricMode === "revenue") {
								const revH = bucket.revenue_idr > 0 ? Math.max(6, bucket.revenue_idr / yAxisMax * PLOT_H) : 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
									onMouseEnter: () => setHoveredIdx(idx),
									onMouseLeave: () => setHoveredIdx(null),
									onClick: () => setPinnedIdx(idx),
									className: "cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
											x: slotX + 4,
											y: 22,
											width: Math.max(12, slotWidth - 8),
											height: 232,
											rx: 10,
											fill: isActive ? "#EFF6FF" : "transparent",
											opacity: isActive ? .8 : 0
										}),
										revH > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
											x: centerX - barWidth / 2,
											y: baseBottom - revH,
											width: barWidth,
											height: revH,
											rx: 6,
											fill: "url(#csRevenueBarGrad)",
											opacity: isActive ? 1 : .82
										}),
										isActive && bucket.revenue_idr > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
											x: centerX,
											y: Math.max(14, baseBottom - revH - 12),
											textAnchor: "middle",
											className: "fill-slate-900 font-mono text-[10.5px] font-bold",
											children: formatCompactIdr(bucket.revenue_idr)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
											x: centerX,
											y: 277,
											textAnchor: "middle",
											className: `font-mono text-[11px] ${isActive ? "fill-blue-700 font-bold" : "fill-slate-500 font-medium"}`,
											children: bucket.label
										})
									]
								}, bucket.key);
							}
							const approvedH = bucket.approved > 0 ? Math.max(5, bucket.approved / yAxisMax * PLOT_H) : 0;
							const pendingAndOther = bucket.pending + bucket.other;
							const secondaryH = pendingAndOther > 0 ? Math.max(5, pendingAndOther / yAxisMax * PLOT_H) : 0;
							const pendingH = pendingAndOther > 0 ? bucket.pending / pendingAndOther * secondaryH : 0;
							const otherH = secondaryH - pendingH;
							const approvedX = centerX - barWidth - barGap / 2;
							const secondaryX = centerX + barGap / 2;
							const topPointY = getY(bucket.total);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
								onMouseEnter: () => setHoveredIdx(idx),
								onMouseLeave: () => setHoveredIdx(null),
								onClick: () => setPinnedIdx(idx),
								className: "cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: slotX + 4,
										y: 22,
										width: Math.max(12, slotWidth - 8),
										height: 232,
										rx: 10,
										fill: isActive ? "#EFF6FF" : "transparent",
										opacity: isActive ? .8 : 0
									}),
									approvedH > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: approvedX,
										y: baseBottom - approvedH,
										width: barWidth,
										height: approvedH,
										rx: 4.5,
										fill: "url(#csApprovedBarGrad)",
										opacity: isActive ? 1 : .85
									}),
									otherH > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: secondaryX,
										y: baseBottom - secondaryH,
										width: barWidth,
										height: otherH,
										rx: 4,
										fill: "#CBD5E1",
										opacity: isActive ? .95 : .75
									}),
									pendingH > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: secondaryX,
										y: baseBottom - pendingH,
										width: barWidth,
										height: pendingH,
										rx: 4,
										fill: "url(#csPendingBarGrad)",
										opacity: isActive ? 1 : .9
									}),
									isActive && bucket.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
										x: centerX,
										y: Math.max(14, topPointY - 12),
										textAnchor: "middle",
										className: "fill-blue-700 font-mono text-[11px] font-bold",
										children: bucket.total
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
										x: centerX,
										y: 277,
										textAnchor: "middle",
										className: `font-mono text-[11px] ${isActive ? "fill-blue-700 font-bold" : "fill-slate-500 font-medium"}`,
										children: bucket.label
									})
								]
							}, bucket.key);
						}),
						smoothLinePath && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: smoothLinePath,
							fill: "none",
							stroke: metricMode === "revenue" ? "#1D4ED8" : "#0F172A",
							strokeWidth: "2.25",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							className: "pointer-events-none"
						}),
						trendPoints.map((pt, idx) => {
							const isActive = activeIndex === idx;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
								className: "pointer-events-none",
								children: [isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: pt.x,
									cy: pt.y,
									r: 8.5,
									fill: "#1D4ED8",
									fillOpacity: .16
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: pt.x,
									cy: pt.y,
									r: isActive ? 4.5 : 3,
									fill: isActive ? "#1D4ED8" : "#FFFFFF",
									stroke: metricMode === "revenue" ? "#1D4ED8" : "#0F172A",
									strokeWidth: "2"
								})]
							}, buckets[idx]?.key || idx);
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-col gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 lg:flex-row lg:items-center lg:justify-between",
				children: [metricMode === "orders" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-xs bg-blue-700" }), "Disetujui"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-xs bg-red-600" }), "Pending"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-xs bg-slate-300" }), "Batal / Exp"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-0.5 w-4 rounded-full bg-slate-900" }), "Tren Total"]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-xs bg-slate-900" }), "Omzet Disetujui"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-0.5 w-4 rounded-full bg-blue-700" }), "Kurva Pertumbuhan"]
					})]
				}), activeBucket && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-slate-900",
							children: activeBucket.range_label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-slate-300",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono tabular-nums text-slate-700",
							children: ["Total ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-slate-900",
								children: activeBucket.total
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-slate-300",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono tabular-nums text-blue-700",
							children: ["Approve ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: activeBucket.approved })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-slate-300",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono tabular-nums text-red-700",
							children: ["Pending ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: activeBucket.pending })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-slate-300",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tabular-nums text-slate-900",
							children: formatIDR(activeBucket.revenue_idr)
						})
					]
				})]
			})]
		})]
	});
};
// src/components/AdminDashboardView.tsx
function isUnlimitedActive(client) {
	return Boolean(client.unlimited_until && new Date(client.unlimited_until).getTime() > Date.now());
}
function getTotalCoins(client) {
	return client.coin_free + client.coin_reguler + client.coin_cadangan;
}
var METRIC_META = {
	active_customers: {
		title: "Daftar Pelanggan Aktif",
		kind: "clients",
		targetTab: "customers"
	},
	active_unlimited: {
		title: "Daftar Pelanggan Unlimited Aktif",
		kind: "clients",
		targetTab: "customers"
	},
	low_coin: {
		title: "Daftar Pelanggan Coin Menipis (<= 15)",
		kind: "clients",
		targetTab: "customers"
	},
	pending_orders: {
		title: "Daftar Order Menunggu Persetujuan (Pending)",
		kind: "orders",
		targetTab: "orders"
	},
	approved_orders: {
		title: "Daftar Order Disetujui (Approved)",
		kind: "orders",
		targetTab: "orders"
	},
	blocked_stopped: {
		title: "Daftar Pelanggan Terblokir / Stop H+1",
		kind: "clients",
		targetTab: "customers"
	}
};
var AdminDashboardView = ({ token, refreshTrigger, processingOrderId, onApproveOrder, onRejectOrder, onOpenTab, onPendingCountSync, onAuthError }) => {
	const [data, setData] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [loadError, setLoadError] = (0, import_react.useState)(null);
	const [selectedMetric, setSelectedMetric] = (0, import_react.useState)(null);
	const [listLoading, setListLoading] = (0, import_react.useState)(false);
	const [lazyClients, setLazyClients] = (0, import_react.useState)({});
	const [lazyOrders, setLazyOrders] = (0, import_react.useState)({});
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [unblockingWa, setUnblockingWa] = (0, import_react.useState)(null);
	const [actionMsg, setActionMsg] = (0, import_react.useState)(null);
	const drilldownContainerRef = (0, import_react.useRef)(null);
	const loadDashboard = (0, import_react.useCallback)(async (forceRefresh = false) => {
		setLoading(true);
		setLoadError(null);
		try {
			const res = await adminGetDashboard(token, forceRefresh);
			setData(res);
			setLazyClients({});
			setLazyOrders({});
			onPendingCountSync?.(res?.stats?.pending_orders_count ?? 0);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Gagal memuat ringkasan dashboard.";
			if (msg.includes("UNAUTHORIZED_ADMIN_SESSION")) onAuthError(err);
			else setLoadError(msg);
		} finally {
			setLoading(false);
		}
	}, [
		token,
		onPendingCountSync,
		onAuthError
	]);
	(0, import_react.useEffect)(() => {
		loadDashboard(refreshTrigger > 0);
	}, [loadDashboard, refreshTrigger]);
	(0, import_react.useEffect)(() => {
		if (!selectedMetric) return;
		const handlePointerDown = (event) => {
			const container = drilldownContainerRef.current;
			if (container && !container.contains(event.target)) {
				setSelectedMetric(null);
				setSearchQuery("");
				setActionMsg(null);
			}
		};
		document.addEventListener("pointerdown", handlePointerDown);
		return () => document.removeEventListener("pointerdown", handlePointerDown);
	}, [selectedMetric]);
	const handleToggleMetric = async (metric) => {
		setSearchQuery("");
		setActionMsg(null);
		if (selectedMetric === metric) {
			setSelectedMetric(null);
			return;
		}
		setSelectedMetric(metric);
		if (!data) return;
		const meta = METRIC_META[metric];
		const dataClients = Array.isArray(data.clients) ? data.clients : [];
		const dataOrders = Array.isArray(data.recent_orders) ? data.recent_orders : [];
		if (meta.kind === "clients") {
			if (dataClients.length === 0 && !lazyClients[metric]) {
				setListLoading(true);
				try {
					const res = await adminGetDashboardMetricItems(token, metric);
					setLazyClients((prev) => ({
						...prev,
						[metric]: Array.isArray(res?.clients) ? res.clients : []
					}));
				} catch (err) {
					onAuthError(err);
				} finally {
					setListLoading(false);
				}
			}
		} else if (dataOrders.length === 0 && !lazyOrders[metric]) {
			setListLoading(true);
			try {
				const res = await adminGetDashboardMetricItems(token, metric);
				setLazyOrders((prev) => ({
					...prev,
					[metric]: Array.isArray(res?.orders) ? res.orders : []
				}));
			} catch (err) {
				onAuthError(err);
			} finally {
				setListLoading(false);
			}
		}
	};
	const handleUnblockClient = async (noWa) => {
		if (unblockingWa) return;
		setUnblockingWa(noWa);
		setActionMsg(null);
		try {
			await adminToggleClientBlock(token, noWa, false, "");
			setActionMsg({
				type: "success",
				text: `Akses client ${formatWhatsAppDisplay(noWa)} berhasil dibuka kembali.`
			});
			await loadDashboard(true);
		} catch (err) {
			onAuthError(err);
		} finally {
			setUnblockingWa(null);
		}
	};
	const kpiCards = (0, import_react.useMemo)(() => {
		const s = data?.stats;
		if (!s) return [];
		return [
			{
				key: "active_customers",
				title: "Pelanggan Aktif",
				value: s.active_customers,
				hint: `dr ${s.total_customers} akun`,
				icon: Users,
				tone: "blue"
			},
			{
				key: "active_unlimited",
				title: "Unlimited Aktif",
				value: s.active_unlimited,
				hint: "paket berjalan",
				icon: Infinity$1,
				tone: "emerald"
			},
			{
				key: "low_coin",
				title: "Coin Menipis",
				value: s.low_coin_count,
				hint: "saldo <= 15",
				icon: Coins,
				tone: "amber"
			},
			{
				key: "pending_orders",
				title: "Order Pending",
				value: s.pending_orders_count,
				hint: s.pending_orders_count > 0 ? "perlu approve" : "antrean kosong",
				icon: Clock,
				tone: "red"
			},
			{
				key: "approved_orders",
				title: "Order Disetujui",
				value: s.approved_orders_count,
				hint: formatIDR(s.approved_revenue_idr),
				icon: TrendingUp,
				tone: "blue"
			},
			{
				key: "blocked_stopped",
				title: "Terblokir / Stop",
				value: s.blocked_or_stopped_count,
				hint: "dibatasi / H+1",
				icon: Ban,
				tone: "slate"
			}
		];
	}, [data]);
	const filteredClients = (0, import_react.useMemo)(() => {
		if (!data || !selectedMetric) return [];
		if (METRIC_META[selectedMetric].kind !== "clients") return [];
		const dataClients = Array.isArray(data.clients) ? data.clients : [];
		let list = dataClients.length > 0 ? dataClients : lazyClients[selectedMetric] || [];
		switch (selectedMetric) {
			case "active_customers":
				list = list.filter((c) => !c.is_blocked && !c.stop_next_day);
				break;
			case "active_unlimited":
				list = list.filter((c) => isUnlimitedActive(c));
				break;
			case "low_coin":
				list = list.filter((c) => !isUnlimitedActive(c) && getTotalCoins(c) <= 15);
				break;
			case "blocked_stopped": list = list.filter((c) => c.is_blocked || c.stop_next_day);
		}
		const q = searchQuery.trim().toLowerCase();
		if (!q) return list;
		return list.filter((c) => {
			const wa = c.no_wa || "";
			return wa.toLowerCase().includes(q) || formatWhatsAppDisplay(wa).toLowerCase().includes(q) || (c.customer_name || "").toLowerCase().includes(q);
		});
	}, [
		data,
		selectedMetric,
		searchQuery,
		lazyClients
	]);
	const filteredOrders = (0, import_react.useMemo)(() => {
		if (!data || !selectedMetric) return [];
		if (METRIC_META[selectedMetric].kind !== "orders") return [];
		const dataOrders = Array.isArray(data.recent_orders) ? data.recent_orders : [];
		const source = dataOrders.length > 0 ? dataOrders : lazyOrders[selectedMetric] || [];
		const targetStatus = selectedMetric === "pending_orders" ? "PENDING" : "APPROVED";
		const list = source.filter((o) => o.status === targetStatus);
		const q = searchQuery.trim().toLowerCase();
		if (!q) return list;
		return list.filter((o) => {
			const wa = o.no_wa || "";
			return (o.order_code || "").toLowerCase().includes(q) || (o.package_name || "").toLowerCase().includes(q) || wa.toLowerCase().includes(q) || formatWhatsAppDisplay(wa).toLowerCase().includes(q);
		});
	}, [
		data,
		selectedMetric,
		searchQuery,
		lazyOrders
	]);
	const toneClasses = {
		blue: {
			iconBox: "bg-blue-50 text-blue-700",
			activeRing: "border-blue-600 ring-2 ring-blue-600/15 bg-blue-50/30",
			valueText: "text-slate-900"
		},
		emerald: {
			iconBox: "bg-emerald-50 text-emerald-700",
			activeRing: "border-emerald-600 ring-2 ring-emerald-600/15 bg-emerald-50/30",
			valueText: "text-slate-900"
		},
		amber: {
			iconBox: "bg-amber-50 text-amber-700",
			activeRing: "border-amber-600 ring-2 ring-amber-600/15 bg-amber-50/30",
			valueText: "text-slate-900"
		},
		red: {
			iconBox: "bg-red-50 text-red-600",
			activeRing: "border-red-600 ring-2 ring-red-600/15 bg-red-50/30",
			valueText: "text-red-700"
		},
		slate: {
			iconBox: "bg-slate-100 text-slate-700",
			activeRing: "border-slate-700 ring-2 ring-slate-700/15 bg-slate-50",
			valueText: "text-slate-900"
		}
	};
	if (loading && !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6",
			children: [
				1,
				2,
				3,
				4,
				5,
				6
			].map((idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[58px] rounded-xl border border-slate-200 bg-white px-3 py-2" }, idx))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-80 rounded-2xl border border-slate-200 bg-white p-6" })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			loadError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium text-red-900",
					children: loadError
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => loadDashboard(true),
					className: "inline-flex min-h-[38px] items-center justify-center rounded-xl bg-red-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700 whitespace-nowrap shrink-0",
					children: "Muat Ulang Dashboard"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: drilldownContainerRef,
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6",
					children: kpiCards.map((card) => {
						const Icon = card.icon;
						const isSelected = selectedMetric === card.key;
						const tone = toneClasses[card.tone];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleToggleMetric(card.key),
							"aria-expanded": isSelected,
							className: `group flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-2.5 py-2 text-left transition-all sm:px-3 ${isSelected ? tone.activeRing : "border-slate-200/90 hover:border-slate-300 hover:shadow-xs"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "min-w-0 truncate text-[10.5px] font-semibold text-slate-600 sm:text-[11px]",
									children: card.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex h-4 w-4 shrink-0 items-center justify-center rounded-md sm:h-5 sm:w-5 ${tone.iconBox}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-2.5 w-2.5 sm:h-3 sm:w-3" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `font-mono text-base font-extrabold leading-none tracking-tight tabular-nums sm:text-lg ${tone.valueText}`,
									children: card.value
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex min-w-0 items-center gap-0.5 text-[10px] font-medium text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden truncate sm:inline",
										children: card.hint
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: `h-3 w-3 shrink-0 transition-transform ${isSelected ? "rotate-90 text-blue-700" : "text-slate-300 group-hover:text-blue-700"}` })]
								})]
							})]
						}, card.key);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: selectedMetric && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
						initial: {
							opacity: 0,
							y: 6
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -4
						},
						transition: {
							duration: .16,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						"aria-label": METRIC_META[selectedMetric].title,
						className: "rounded-2xl border border-blue-200 bg-white p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold text-slate-900 sm:text-base",
										children: METRIC_META[selectedMetric].title
									}), !listLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-xs font-bold tabular-nums text-blue-700",
										children: [
											"(",
											METRIC_META[selectedMetric].kind === "clients" ? filteredClients.length : filteredOrders.length,
											")"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-xs text-slate-500",
									children: "Data daftar ditarik sesuai metrik yang dipilih untuk menghemat egress."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex-1 sm:w-52 sm:flex-initial",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: searchQuery,
												onChange: (e) => setSearchQuery(e.target.value),
												placeholder: "Cari WA, nama, kode...",
												className: "min-h-[36px] w-full rounded-xl border border-slate-300 bg-slate-50 pl-8 pr-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => onOpenTab(METRIC_META[selectedMetric].targetTab, selectedMetric === "pending_orders"),
											className: "inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kelola Penuh" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSelectedMetric(null),
											"aria-label": "Tutup daftar detail",
											className: "inline-flex h-[36px] w-[36px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
										})
									]
								})]
							}),
							actionMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "status",
								className: `mt-4 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${actionMsg.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"}`,
								children: actionMsg.text
							}),
							listLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "py-8 text-center text-xs font-medium text-slate-500",
								children: "Memuat daftar detail..."
							}) : METRIC_META[selectedMetric].kind === "clients" ? filteredClients.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500",
								children: "Tidak ada data pelanggan yang cocok dengan filter ini."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 divide-y divide-slate-100",
								children: filteredClients.map((client) => {
									const isUnl = isUnlimitedActive(client);
									const totalCoins = getTotalCoins(client);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-bold text-slate-900",
														children: client.customer_name || "Pelanggan Tanpa Nama"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														className: "text-slate-300",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-xs font-semibold text-blue-700",
														children: formatWhatsAppDisplay(client.no_wa)
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2 text-xs text-slate-500",
												children: [
													isUnl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-semibold text-emerald-700",
														children: ["Unlimited s/d ", formatJakartaDateTime(client.unlimited_until)]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono tabular-nums text-slate-700",
														children: [
															"Total Saldo: ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [totalCoins, " Coin"] }),
															" (Free",
															" ",
															client.coin_free,
															" · Reg ",
															client.coin_reguler,
															" · Cad",
															" ",
															client.coin_cadangan,
															")"
														]
													}),
													client.is_blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-semibold text-red-700",
														children: ["Diblokir", client.block_reason ? ` (${client.block_reason})` : ""]
													})] }),
													client.stop_next_day && !client.is_blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 font-semibold text-amber-700",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3 w-3" }), "Stop H+1 Aktif"]
													})] })
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 shrink-0",
											children: [client.is_blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: unblockingWa === client.no_wa,
												onClick: () => handleUnblockClient(client.no_wa),
												className: "inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "h-3.5 w-3.5" }), unblockingWa === client.no_wa ? "Membuka..." : "Buka Blokir"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => onOpenTab("customers"),
												className: "inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap",
												children: "Kelola Client"
											})]
										})]
									}, client.no_wa);
								})
							}) : filteredOrders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500",
								children: "Tidak ada data order yang cocok dengan filter ini."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 divide-y divide-slate-100",
								children: filteredOrders.map((ord) => {
									const isBusy = processingOrderId === ord.id;
									const isPending = ord.status === "PENDING";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-sm font-bold text-slate-900",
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
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														className: "text-slate-300",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-xs font-bold tabular-nums text-slate-800",
														children: ord.amount_idr > 0 ? formatIDR(ord.amount_idr) : "Nego WA"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2 text-xs text-slate-500",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono text-slate-700",
														children: ["WA: ", formatWhatsAppDisplay(ord.no_wa)]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatJakartaDateTime(ord.created_at) })
												]
											})]
										}), isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: isBusy,
												onClick: () => onApproveOrder(ord.id),
												className: "inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), isBusy ? "Memproses..." : "Setujui"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: isBusy,
												onClick: () => onRejectOrder(ord.id),
												className: "inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:opacity-60 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5" }), "Tolak"]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), "Disetujui"]
										})]
									}, ord.id);
								})
							})
						]
					}, selectedMetric)
				})]
			}),
			data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderAnalyticsChart, {
				weeklyOrders: Array.isArray(data.weekly_orders) ? data.weekly_orders : [],
				monthlyOrders: Array.isArray(data.monthly_orders) ? data.monthly_orders : []
			})
		]
	});
};
// src/components/AdminServerConsole.tsx
var AdminServerConsole = ({ session, initialTab = "dashboard", onTabChange, onPendingCountChange, onSessionExpired }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)(initialTab);
	const [dashboardRefreshTick, setDashboardRefreshTick] = (0, import_react.useState)(0);
	const [overview, setOverview] = (0, import_react.useState)(null);
	const [orders, setOrders] = (0, import_react.useState)([]);
	const [pendingCount, setPendingCount] = (0, import_react.useState)(0);
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("ALL");
	const [ordersOffset, setOrdersOffset] = (0, import_react.useState)(0);
	const [hasMoreOrders, setHasMoreOrders] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [processingOrderId, setProcessingOrderId] = (0, import_react.useState)(null);
	const [expiringOrders, setExpiringOrders] = (0, import_react.useState)(false);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const [settingsForm, setSettingsForm] = (0, import_react.useState)(null);
	const [savingSettings, setSavingSettings] = (0, import_react.useState)(false);
	const [qrSizeNote, setQrSizeNote] = (0, import_react.useState)("");
	const [oldPassword, setOldPassword] = (0, import_react.useState)("");
	const [newUsername, setNewUsername] = (0, import_react.useState)(session.username);
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [savingCreds, setSavingCreds] = (0, import_react.useState)(false);
	const [editingPkg, setEditingPkg] = (0, import_react.useState)(null);
	const [pkgModalTab, setPkgModalTab] = (0, import_react.useState)("details");
	const [serviceFeeInput, setServiceFeeInput] = (0, import_react.useState)("");
	const [taxInput, setTaxInput] = (0, import_react.useState)("");
	const [discountInput, setDiscountInput] = (0, import_react.useState)("");
	const [pkgQrNote, setPkgQrNote] = (0, import_react.useState)("");
	const [pkgPosterNote, setPkgPosterNote] = (0, import_react.useState)("");
	const [pkgPosterMeta, setPkgPosterMeta] = (0, import_react.useState)(null);
	const [promoIntervalInput, setPromoIntervalInput] = (0, import_react.useState)("");
	const [promoIntervalUnit, setPromoIntervalUnit] = (0, import_react.useState)("MINUTES");
	const [savingPkg, setSavingPkg] = (0, import_react.useState)(false);
	const [popupOrder, setPopupOrder] = (0, import_react.useState)(null);
	const [notifPerm, setNotifPerm] = (0, import_react.useState)(getNotificationPermissionState);
	const [nativePopupCaps, setNativePopupCaps] = (0, import_react.useState)(getNativeAndroidPopupCapabilities);
	const [keepaliveStatus, setKeepaliveStatus] = (0, import_react.useState)(getLastKeepalivePingInfo);
	const [pingingKeepalive, setPingingKeepalive] = (0, import_react.useState)(false);
	const [soundEnabled, setSoundEnabled] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("cs_admin_sound_enabled") !== "0";
		} catch {
			return true;
		}
	});
	const pollTimerRef = (0, import_react.useRef)(null);
	const knownPendingIdsRef = (0, import_react.useRef)(null);
	const soundEnabledRef = (0, import_react.useRef)(soundEnabled);
	const ordersRef = (0, import_react.useRef)(orders);
	ordersRef.current = orders;
	(0, import_react.useEffect)(() => {
		soundEnabledRef.current = soundEnabled;
		try {
			localStorage.setItem("cs_admin_sound_enabled", soundEnabled ? "1" : "0");
		} catch {}
	}, [soundEnabled]);
	const [orderSummary, setOrderSummary] = (0, import_react.useState)({
		total: 0,
		approved: 0,
		closed: 0,
		revenueIdr: 0
	});
	(0, import_react.useEffect)(() => {
		onPendingCountChange?.(pendingCount);
		document.title = pendingCount > 0 ? `(${pendingCount}) Order Masuk · Mahika Tech (Server Koin)` : "Mahika Tech (Server Koin) — Server Koin & Aplikasi Client";
		return () => {
			document.title = "Mahika Tech (Server Koin) — Server Koin & Aplikasi Client";
		};
	}, [pendingCount, onPendingCountChange]);
	const closePackageModal = (0, import_react.useCallback)(() => {
		setEditingPkg(null);
		setPkgModalTab("details");
		setServiceFeeInput("");
		setTaxInput("");
		setDiscountInput("");
		setPromoIntervalInput("");
		setPromoIntervalUnit("MINUTES");
		setPkgQrNote("");
		setPkgPosterNote("");
		setPkgPosterMeta(null);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!popupOrder && !editingPkg) return;
		const onKeyDown = (e) => {
			if (e.key !== "Escape") return;
			if (popupOrder) setPopupOrder(null);
			else if (editingPkg && !savingPkg) closePackageModal();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		popupOrder,
		editingPkg,
		savingPkg,
		closePackageModal
	]);
	(0, import_react.useEffect)(() => {
		setActiveTab(initialTab);
	}, [initialTab]);
	const switchTab = (tab) => {
		setActiveTab(tab);
		onTabChange?.(tab);
	};
	const handleAuthError = (0, import_react.useCallback)((err) => {
		const msg = err instanceof Error ? err.message : "Terjadi kesalahan server.";
		if (msg.includes("UNAUTHORIZED_ADMIN_SESSION")) {
			onSessionExpired();
			return;
		}
		setFeedback({
			type: "error",
			text: msg
		});
	}, [onSessionExpired]);
	const processIncomingPendingOrders = (0, import_react.useCallback)((candidateOrders, totalPending, filterUsed) => {
		const pendingList = (Array.isArray(candidateOrders) ? candidateOrders : []).filter((o) => o?.status === "PENDING");
		if (totalPending === 0) {
			knownPendingIdsRef.current = /* @__PURE__ */ new Set();
			setPopupOrder((prev) => prev ? null : prev);
			return;
		}
		if (filterUsed !== "ALL" && filterUsed !== "PENDING") return;
		if (knownPendingIdsRef.current === null) {
			knownPendingIdsRef.current = new Set(pendingList.map((o) => o.id));
			if (pendingList.length > 0) {
				const newest = pendingList[0];
				setPopupOrder(newest);
				if (soundEnabledRef.current) playOrderAlertSound();
				vibrateOrderAlert();
				dispatchApkAndBrowserOrderNotification(newest, totalPending);
			}
			return;
		}
		const newlyArrived = pendingList.filter((o) => !knownPendingIdsRef.current.has(o.id));
		knownPendingIdsRef.current = new Set(pendingList.map((o) => o.id));
		if (newlyArrived.length > 0) {
			const newest = newlyArrived[0];
			setPopupOrder(newest);
			if (soundEnabledRef.current) playOrderAlertSound();
			vibrateOrderAlert();
			dispatchApkAndBrowserOrderNotification(newest, totalPending);
		}
	}, []);
	const loadData = (0, import_react.useCallback)(async (filter = statusFilter, resetOffset = true, forceSyncSettingsForm = false) => {
		setLoading(true);
		try {
			const [ov, ordRes] = await Promise.all([adminGetOverview(session.token), adminGetOrders(session.token, filter, 20, resetOffset ? 0 : ordersOffset)]);
			const safeOverview = {
				pending_count: Number(ov?.pending_count || 0),
				total_server_purchase_units: Number(ov?.total_server_purchase_units || 0),
				settings: ov?.settings,
				packages: Array.isArray(ov?.packages) ? ov.packages : [],
				clients: Array.isArray(ov?.clients) ? ov.clients : []
			};
			const safeOrders = Array.isArray(ordRes?.orders) ? ordRes.orders : [];
			const safePendingCount = Number(ordRes?.pending_count || 0);
			setOverview(safeOverview);
			setSettingsForm((prev) => forceSyncSettingsForm || !prev ? safeOverview.settings : prev);
			setPendingCount(safePendingCount);
			if (resetOffset) {
				setOrders(safeOrders);
				setOrdersOffset(safeOrders.length);
			} else {
				setOrders((prev) => [...prev, ...safeOrders]);
				setOrdersOffset((prev) => prev + safeOrders.length);
			}
			setHasMoreOrders(safeOrders.length === 20);
			if (resetOffset) {
				if (filter === "ALL") {
					const approvedList = safeOrders.filter((o) => o.status === "APPROVED");
					const closedList = safeOrders.filter((o) => o.status === "REJECTED" || o.status === "EXPIRED");
					setOrderSummary({
						total: safeOrders.length,
						approved: approvedList.length,
						closed: closedList.length,
						revenueIdr: approvedList.reduce((acc, o) => acc + (o.amount_idr || 0), 0)
					});
				} else if (filter === "APPROVED") setOrderSummary((prev) => ({
					...prev,
					approved: safeOrders.length,
					revenueIdr: safeOrders.reduce((acc, o) => acc + (o.amount_idr || 0), 0)
				}));
				setDashboardRefreshTick((t) => t + 1);
				if (safePendingCount > 0 && filter !== "ALL" && filter !== "PENDING") {
					const pendRes = await adminGetOrders(session.token, "PENDING", 10, 0);
					processIncomingPendingOrders(Array.isArray(pendRes?.orders) ? pendRes.orders : [], Number(pendRes?.pending_count || 0), "PENDING");
				} else processIncomingPendingOrders(safeOrders, safePendingCount, filter);
			}
		} catch (err) {
			handleAuthError(err);
		} finally {
			setLoading(false);
		}
	}, [
		session.token,
		statusFilter,
		ordersOffset,
		handleAuthError,
		processIncomingPendingOrders
	]);
	(0, import_react.useEffect)(() => {
		if (activeTab === "dashboard") return;
		if (activeTab === "orders" || !overview) loadData(statusFilter, true);
	}, [activeTab, statusFilter]);
	(0, import_react.useEffect)(() => {
		let active = true;
		const syncNotificationState = async () => {
			await initAndroidNotificationChannel();
			const currentPerm = await getNotificationPermissionStateAsync();
			if (!active) return;
			setNotifPerm(currentPerm);
			setNativePopupCaps(getNativeAndroidPopupCapabilities());
			if (isCapacitorNative() && currentPerm === "default") {
				const requested = await requestOrderNotificationPermission();
				if (active) {
					setNotifPerm(requested);
					setNativePopupCaps(getNativeAndroidPopupCapabilities());
				}
			}
			const dailyPing = await ensureDailyKeepalivePing(false);
			if (active && dailyPing) setKeepaliveStatus(dailyPing);
		};
		syncNotificationState();
		const openOrderPopupFromSignal = (targetOrderId) => {
			setActiveTab("orders");
			onTabChange?.("orders");
			setStatusFilter("PENDING");
			if (targetOrderId) {
				const matched = ordersRef.current.find((o) => o.id === targetOrderId);
				if (matched) {
					setPopupOrder(matched);
					return;
				}
			}
			adminGetOrders(session.token, "PENDING", 5, 0).then((pendRes) => {
				const pendList = Array.isArray(pendRes?.orders) ? pendRes.orders : [];
				if (pendList.length === 0) return;
				const match = targetOrderId && pendList.find((o) => o.id === targetOrderId) || pendList[0];
				if (match) setPopupOrder(match);
			}).catch(() => {});
		};
		const unsubTap = subscribeAndroidNotificationTap((orderId) => {
			openOrderPopupFromSignal(orderId);
		});
		const unsubOpenPopup = subscribeOpenOrderPopupRequest((detail) => {
			openOrderPopupFromSignal(detail?.orderId);
		});
		return () => {
			active = false;
			unsubTap();
			unsubOpenPopup();
		};
	}, [onTabChange, session.token]);
	(0, import_react.useEffect)(() => {
		let pollingInFlight = false;
		const pollPendingOnly = async (fromRealtimeOrResume = false) => {
			if (pollingInFlight) return;
			const nativeMode = isCapacitorNative();
			if (!fromRealtimeOrResume && !nativeMode && document.visibilityState !== "visible") return;
			if (typeof navigator !== "undefined" && !navigator.onLine) return;
			pollingInFlight = true;
			try {
				if (activeTab === "orders" && ordersOffset <= 20) {
					const res = await adminGetOrders(session.token, statusFilter, 20, 0);
					const safeList = Array.isArray(res?.orders) ? res.orders : [];
					const safePend = Number(res?.pending_count || 0);
					setPendingCount(safePend);
					setOrders(safeList);
					setHasMoreOrders(safeList.length === 20);
					if (safePend > 0 && statusFilter !== "ALL" && statusFilter !== "PENDING") {
						const prevKnownCount = knownPendingIdsRef.current?.size ?? 0;
						if (knownPendingIdsRef.current === null || safePend > prevKnownCount) {
							const pendRes = await adminGetOrders(session.token, "PENDING", 5, 0);
							processIncomingPendingOrders(Array.isArray(pendRes?.orders) ? pendRes.orders : [], Number(pendRes?.pending_count || 0), "PENDING");
						}
					} else processIncomingPendingOrders(safeList, safePend, statusFilter);
				} else {
					const pendRes = await adminGetOrders(session.token, "PENDING", 5, 0);
					const safeList = Array.isArray(pendRes?.orders) ? pendRes.orders : [];
					const safePend = Number(pendRes?.pending_count || 0);
					setPendingCount(safePend);
					processIncomingPendingOrders(safeList, safePend, "PENDING");
				}
				if (fromRealtimeOrResume) setDashboardRefreshTick((t) => t + 1);
			} catch (err) {
				handleAuthError(err);
			} finally {
				pollingInFlight = false;
			}
		};
		const startPolling = (intervalMs = 15e3) => {
			if (pollTimerRef.current !== null) window.clearInterval(pollTimerRef.current);
			pollTimerRef.current = window.setInterval(() => {
				pollPendingOnly(false);
			}, intervalMs);
		};
		const stopPolling = () => {
			if (pollTimerRef.current !== null) {
				window.clearInterval(pollTimerRef.current);
				pollTimerRef.current = null;
			}
		};
		const onVisibilityChange = () => {
			if (document.visibilityState === "visible") {
				setNativePopupCaps(getNativeAndroidPopupCapabilities());
				startPolling(15e3);
				pollPendingOnly(true);
				ensureDailyKeepalivePing(false).then((res) => {
					if (res) setKeepaliveStatus(res);
				});
			} else if (isCapacitorNative()) startPolling(2e4);
			else stopPolling();
		};
		const onWindowFocus = () => {
			setNativePopupCaps(getNativeAndroidPopupCapabilities());
			pollPendingOnly(true);
		};
		const unsubRealtime = subscribeAdminNewOrders(() => {
			pollPendingOnly(true);
		});
		let capAppHandle = null;
		let capDisposed = false;
		if (isCapacitorNative()) App$1.addListener("appStateChange", ({ isActive }) => {
			if (isActive) {
				setNativePopupCaps(getNativeAndroidPopupCapabilities());
				startPolling(15e3);
				pollPendingOnly(true);
				ensureDailyKeepalivePing(false).then((res) => {
					if (res) setKeepaliveStatus(res);
				});
			} else startPolling(2e4);
		}).then((listener) => {
			if (capDisposed) listener.remove().catch(() => {});
			else capAppHandle = listener;
		}).catch(() => {});
		startPolling(15e3);
		pollPendingOnly(true);
		document.addEventListener("visibilitychange", onVisibilityChange);
		window.addEventListener("focus", onWindowFocus);
		return () => {
			capDisposed = true;
			stopPolling();
			unsubRealtime();
			if (capAppHandle) capAppHandle.remove().catch(() => {});
			document.removeEventListener("visibilitychange", onVisibilityChange);
			window.removeEventListener("focus", onWindowFocus);
		};
	}, [
		session.token,
		statusFilter,
		activeTab,
		ordersOffset,
		handleAuthError,
		processIncomingPendingOrders
	]);
	const handleEnableApkNotifications = async () => {
		const nextPerm = await requestOrderNotificationPermission();
		setNotifPerm(nextPerm);
		setNativePopupCaps(getNativeAndroidPopupCapabilities());
		if (soundEnabled) playOrderAlertSound();
		vibrateOrderAlert();
		if (nextPerm === "granted") setFeedback({
			type: "success",
			text: "Notifikasi pop-up APK/Browser aktif. Setiap order coin masuk akan memaksa muncul di layar HP."
		});
		else if (nextPerm === "denied") setFeedback({
			type: "error",
			text: "Izin notifikasi sistem ditolak browser/perangkat, namun pop-up aplikasi tetap muncul otomatis saat ada order masuk."
		});
		else setFeedback({
			type: "success",
			text: "Pop-up notifikasi dalam aplikasi dan suara peringatan sudah aktif."
		});
		if (pendingCount > 0) {
			const pendingFromList = orders.find((o) => o.status === "PENDING");
			if (pendingFromList) {
				setPopupOrder(pendingFromList);
				dispatchApkAndBrowserOrderNotification(pendingFromList, pendingCount);
			} else try {
				const pendRes = await adminGetOrders(session.token, "PENDING", 1, 0);
				const firstPending = Array.isArray(pendRes?.orders) ? pendRes.orders[0] : void 0;
				if (firstPending) {
					setPopupOrder(firstPending);
					dispatchApkAndBrowserOrderNotification(firstPending, Number(pendRes?.pending_count || 1));
				}
			} catch {}
		}
	};
	const handleTestOrderPopup = async () => {
		if (notifPerm === "default") {
			const nextPerm = await requestOrderNotificationPermission();
			setNotifPerm(nextPerm);
		}
		setNativePopupCaps(getNativeAndroidPopupCapabilities());
		const targetOrder = orders.find((o) => o.status === "PENDING") || {
			id: "__TEST_POPUP__",
			order_code: "ORD-TEST-POPUP",
			no_wa: "081234567890",
			package_id: "pkg-test",
			package_name: "Simulasi Paket 500 Coin",
			package_type: "COIN",
			coin_amount: 500,
			duration_months: 0,
			amount_idr: 5e4,
			status: "PENDING",
			notes: "Simulasi tes pop-up notifikasi order",
			expires_at: new Date(Date.now() + 864e5).toISOString(),
			created_at: (/* @__PURE__ */ new Date()).toISOString()
		};
		if (soundEnabled) playOrderAlertSound();
		vibrateOrderAlert();
		dispatchApkAndBrowserOrderNotification(targetOrder, Math.max(pendingCount, 1));
		setPopupOrder(targetOrder);
		setFeedback({
			type: "success",
			text: "Tes notifikasi pop-up order dikirim (pop-up layar, suara, getar, dan notifikasi sistem HP)."
		});
	};
	const handleApproveOrder = async (orderId) => {
		if (orderId === "__TEST_POPUP__") {
			setPopupOrder(null);
			setFeedback({
				type: "success",
				text: "Simulasi tes pop-up notifikasi order selesai."
			});
			return;
		}
		if (processingOrderId) return;
		setProcessingOrderId(orderId);
		setFeedback(null);
		try {
			const res = await adminApproveOrder(session.token, orderId);
			const settleNote = res.settled_cadangan > 0 ? ` (Otomatis melunasi ${res.settled_cadangan} Coin Cadangan terpakai)` : "";
			setFeedback({
				type: "success",
				text: `Order ${res.order_code} untuk ${formatWhatsAppDisplay(res.no_wa)} disetujui.${settleNote}`
			});
			setPopupOrder((prev) => prev?.id === orderId ? null : prev);
			await loadData(statusFilter, true);
		} catch (err) {
			handleAuthError(err);
		} finally {
			setProcessingOrderId(null);
		}
	};
	const handleRejectOrder = async (orderId) => {
		if (processingOrderId) return;
		setProcessingOrderId(orderId);
		setFeedback(null);
		try {
			await adminRejectOrder(session.token, orderId, "Ditolak oleh Admin Server");
			setFeedback({
				type: "success",
				text: "Order berhasil ditolak."
			});
			setPopupOrder((prev) => prev?.id === orderId ? null : prev);
			await loadData(statusFilter, true);
		} catch (err) {
			handleAuthError(err);
		} finally {
			setProcessingOrderId(null);
		}
	};
	const handleExpireStaleOrders = async () => {
		if (expiringOrders) return;
		setExpiringOrders(true);
		setFeedback(null);
		try {
			const res = await adminExpireStaleOrders(session.token);
			setFeedback({
				type: "success",
				text: res.expired_count > 0 ? `${res.expired_count} order pending melebihi 24 jam berhasil ditandai EXPIRED.` : "Tidak ada order pending yang kedaluwarsa (>24 jam)."
			});
			await loadData(statusFilter, true);
		} catch (err) {
			handleAuthError(err);
		} finally {
			setExpiringOrders(false);
		}
	};
	const handleQrUpload = async (e) => {
		const input = e.target;
		const file = input.files?.[0];
		if (!file || !settingsForm) {
			input.value = "";
			return;
		}
		setFeedback(null);
		try {
			const { dataUrl, sizeKb } = await compressQrImageToDataUrl(file);
			setSettingsForm((prev) => prev ? {
				...prev,
				qr_code_url: dataUrl
			} : prev);
			setQrSizeNote(`QR global dikompresi otomatis ke ${sizeKb} KB (siap disimpan, maks 300 KB).`);
		} catch (err) {
			setFeedback({
				type: "error",
				text: err instanceof Error ? err.message : "Gagal memproses gambar QR Code."
			});
		} finally {
			input.value = "";
		}
	};
	const handlePackageQrUpload = async (e) => {
		const input = e.target;
		const file = input.files?.[0];
		if (!file || !editingPkg) {
			input.value = "";
			return;
		}
		setFeedback(null);
		try {
			const { dataUrl, sizeKb } = await compressQrImageToDataUrl(file);
			setEditingPkg((prev) => prev ? {
				...prev,
				qr_code_url: dataUrl
			} : prev);
			setPkgQrNote(`QR khusus paket dikompresi otomatis ke ${sizeKb} KB (siap disimpan, maks 300 KB).`);
		} catch (err) {
			setFeedback({
				type: "error",
				text: err instanceof Error ? err.message : "Gagal memproses gambar QR Code paket."
			});
		} finally {
			input.value = "";
		}
	};
	const handlePackagePosterUpload = async (e) => {
		const input = e.target;
		const file = input.files?.[0];
		if (!file || !editingPkg) {
			input.value = "";
			return;
		}
		setFeedback(null);
		try {
			const { dataUrl, sizeKb, width, height } = await compressPromoPosterToDataUrl(file);
			setEditingPkg((prev) => prev ? {
				...prev,
				promo_active: true,
				promo_poster_url: dataUrl
			} : prev);
			setPkgPosterMeta({
				width,
				height,
				sizeKb
			});
			setPkgPosterNote(`Poster promosi siap (${width} × ${height} px · ${sizeKb} KB, tampil berjalan di header Client).`);
		} catch (err) {
			setFeedback({
				type: "error",
				text: err instanceof Error ? err.message : "Gagal memproses gambar poster promosi."
			});
		} finally {
			input.value = "";
		}
	};
	const syncPromoIntervalFromMinutes = (minutes) => {
		const m = Math.max(Math.trunc(Number(minutes) || 0), 0);
		if (m <= 0) {
			setPromoIntervalInput("");
			setPromoIntervalUnit("MINUTES");
		} else if (m >= 60 && m % 60 === 0) {
			setPromoIntervalInput(String(m / 60));
			setPromoIntervalUnit("HOURS");
		} else {
			setPromoIntervalInput(String(m));
			setPromoIntervalUnit("MINUTES");
		}
	};
	const handleQuickTogglePromo = async (pkg) => {
		if (savingPkg) return;
		const nextPromoActive = !pkg.promo_active;
		if (nextPromoActive && !pkg.promo_poster_url) {
			setPkgQrNote("");
			setPkgPosterMeta(null);
			setServiceFeeInput(pkg.service_fee_percent ? String(pkg.service_fee_percent) : "");
			setTaxInput(pkg.tax_percent ? String(pkg.tax_percent) : "");
			setDiscountInput(pkg.discount_percent ? String(pkg.discount_percent) : "");
			syncPromoIntervalFromMinutes(pkg.promo_interval_minutes);
			setPkgPosterNote("Unggah gambar poster promosi terlebih dahulu agar Post Promosi bisa berjalan di header Client.");
			setPkgModalTab("promo");
			setEditingPkg({
				...pkg,
				service_fee_percent: pkg.service_fee_percent ?? 0,
				tax_percent: pkg.tax_percent ?? 0,
				discount_percent: pkg.discount_percent ?? 0,
				promo_active: true,
				promo_poster_url: pkg.promo_poster_url || "",
				promo_interval_minutes: pkg.promo_interval_minutes ?? 0,
				qr_code_url: pkg.qr_code_url || ""
			});
			return;
		}
		setSavingPkg(true);
		setFeedback(null);
		try {
			await adminManagePackage(session.token, {
				...pkg,
				promo_active: nextPromoActive
			});
			setFeedback({
				type: "success",
				text: nextPromoActive ? `Post promosi "${pkg.name}" diaktifkan dan tampil di header Client.` : `Post promosi "${pkg.name}" dinonaktifkan dari header Client.`
			});
			await loadData(statusFilter, true);
		} catch (err) {
			handleAuthError(err);
		} finally {
			setSavingPkg(false);
		}
	};
	const handleSaveSettings = async (e) => {
		e.preventDefault();
		if (!settingsForm || savingSettings) return;
		setSavingSettings(true);
		setFeedback(null);
		try {
			await adminUpdateSettings(session.token, settingsForm);
			await loadData(statusFilter, true, true);
			setFeedback({
				type: "success",
				text: "Pengaturan pembayaran, QR Code & server berhasil disimpan ke database dan disinkronkan ke Client."
			});
		} catch (err) {
			handleAuthError(err);
		} finally {
			setSavingSettings(false);
		}
	};
	const handleSaveCredentials = async (e) => {
		e.preventDefault();
		if (savingCreds) return;
		setSavingCreds(true);
		setFeedback(null);
		try {
			const res = await adminChangeCredentials(session.token, oldPassword, newUsername, newPassword);
			setOldPassword("");
			setNewPassword("");
			setFeedback({
				type: "success",
				text: `Kredensial admin diperbarui (username: ${res.username}).`
			});
		} catch (err) {
			handleAuthError(err);
		} finally {
			setSavingCreds(false);
		}
	};
	const handleSavePackage = async (e) => {
		e.preventDefault();
		if (!editingPkg || savingPkg) return;
		setSavingPkg(true);
		setFeedback(null);
		try {
			await adminManagePackage(session.token, editingPkg);
			setEditingPkg(null);
			setServiceFeeInput("");
			setTaxInput("");
			setDiscountInput("");
			setPromoIntervalInput("");
			setPromoIntervalUnit("MINUTES");
			setPkgQrNote("");
			setPkgPosterNote("");
			setPkgPosterMeta(null);
			setFeedback({
				type: "success",
				text: "Paket coin, tarif %, QR Code, & status post promosi disimpan dan otomatis disinkronkan ke Client."
			});
			await loadData(statusFilter, true);
		} catch (err) {
			handleAuthError(err);
		} finally {
			setSavingPkg(false);
		}
	};
	const openEditPackage = (pkg, initialModalTab = "details") => {
		setPkgQrNote("");
		setPkgPosterNote("");
		setPkgPosterMeta(null);
		setServiceFeeInput(pkg.service_fee_percent ? String(pkg.service_fee_percent) : "");
		setTaxInput(pkg.tax_percent ? String(pkg.tax_percent) : "");
		setDiscountInput(pkg.discount_percent ? String(pkg.discount_percent) : "");
		syncPromoIntervalFromMinutes(pkg.promo_interval_minutes);
		setPkgModalTab(initialModalTab);
		setEditingPkg({
			...pkg,
			service_fee_percent: pkg.service_fee_percent ?? 0,
			tax_percent: pkg.tax_percent ?? 0,
			discount_percent: pkg.discount_percent ?? 0,
			promo_active: Boolean(pkg.promo_active),
			promo_poster_url: pkg.promo_poster_url || "",
			promo_interval_minutes: pkg.promo_interval_minutes ?? 0,
			qr_code_url: pkg.qr_code_url || ""
		});
	};
	const openNewPackage = () => {
		setPkgQrNote("");
		setPkgPosterNote("");
		setPkgPosterMeta(null);
		setServiceFeeInput("");
		setTaxInput("");
		setDiscountInput("");
		setPromoIntervalInput("");
		setPromoIntervalUnit("MINUTES");
		setPkgModalTab("details");
		setEditingPkg({
			id: `pkg-${Date.now()}`,
			name: "",
			package_type: "COIN",
			coin_amount: 500,
			duration_months: 0,
			price_idr: 4e4,
			service_fee_percent: 0,
			tax_percent: 0,
			discount_percent: 0,
			promo_active: false,
			promo_poster_url: "",
			promo_interval_minutes: 0,
			description: "",
			qr_code_url: "",
			is_active: true,
			sort_order: (overview?.packages?.length || 6) + 1
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			pendingCount > 0 && activeTab !== "orders" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "flex flex-col gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-bold text-red-950",
						children: [
							"Ada ",
							pendingCount,
							" Order Pembelian Coin Menunggu Persetujuan"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-red-800",
						children: "Periksa bukti transfer WhatsApp client lalu klik Setujui agar coin atau paket unlimited aktif otomatis."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						switchTab("orders");
						setStatusFilter("PENDING");
					},
					className: "inline-flex min-h-[40px] items-center justify-center rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 whitespace-nowrap shrink-0",
					children: "Tinjau Order Pending"
				})]
			}),
			feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: `rounded-xl border p-3.5 text-xs font-medium ${feedback.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"}`,
				children: feedback.text
			}),
			activeTab === "dashboard" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboardView, {
				token: session.token,
				refreshTrigger: dashboardRefreshTick,
				processingOrderId,
				onApproveOrder: handleApproveOrder,
				onRejectOrder: handleRejectOrder,
				onPendingCountSync: (cnt) => setPendingCount(cnt),
				onOpenTab: (tab, filterPending) => {
					switchTab(tab);
					if (filterPending) setStatusFilter("PENDING");
				},
				onAuthError: handleAuthError
			}),
			activeTab === "orders" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setStatusFilter("ALL"),
							className: `flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${statusFilter === "ALL" ? "border-blue-600 ring-2 ring-blue-600/15 bg-blue-50/30" : "border-slate-200/90 hover:border-slate-300"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-[11px] font-semibold text-slate-500",
								children: "Order Terbaru"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-lg font-extrabold leading-none tabular-nums text-slate-900",
									children: orderSummary.total || orders.length
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-[10px] font-medium text-slate-400",
									children: "semua status"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setStatusFilter("PENDING"),
							className: `flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${statusFilter === "PENDING" ? "border-red-600 ring-2 ring-red-600/15 bg-red-50/30" : "border-slate-200/90 hover:border-slate-300"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-[11px] font-semibold text-slate-500",
								children: "Order Pending"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-lg font-extrabold leading-none tabular-nums text-red-600",
									children: pendingCount
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-[10px] font-medium text-slate-400",
									children: pendingCount > 0 ? "perlu approve" : "antrean kosong"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setStatusFilter("APPROVED"),
							className: `flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${statusFilter === "APPROVED" ? "border-emerald-600 ring-2 ring-emerald-600/15 bg-emerald-50/30" : "border-slate-200/90 hover:border-slate-300"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-[11px] font-semibold text-slate-500",
								children: "Disetujui"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-lg font-extrabold leading-none tabular-nums text-emerald-700",
									children: orderSummary.approved
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-[10px] font-medium text-slate-400",
									children: "approved"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setStatusFilter("REJECTED"),
							className: `flex w-full flex-col justify-between gap-1 rounded-xl border bg-white px-3 py-2 text-left transition-colors ${statusFilter === "REJECTED" || statusFilter === "EXPIRED" ? "border-amber-600 ring-2 ring-amber-600/15 bg-amber-50/30" : "border-slate-200/90 hover:border-slate-300"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-[11px] font-semibold text-slate-500",
								children: "Ditolak / Expired"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-lg font-extrabold leading-none tabular-nums text-amber-700",
									children: orderSummary.closed
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-[10px] font-medium text-slate-400",
									children: "dibatalkan"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 flex w-full flex-col justify-between gap-1 rounded-xl border border-slate-200/90 bg-white px-3 py-2 sm:col-span-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-[11px] font-semibold text-slate-500",
								children: "Omzet Disetujui"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-mono text-base font-extrabold leading-none tabular-nums text-blue-700",
									children: formatIDR(orderSummary.revenueIdr)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-[10px] font-medium text-slate-400",
									children: "terverifikasi"
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-slate-900",
								children: "Daftar Order Pembelian Coin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => loadData(statusFilter, true),
										disabled: loading,
										className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${loading ? "animate-spin" : ""}` }), "Segarkan"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleExpireStaleOrders,
										disabled: expiringOrders,
										className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 text-amber-600" }), expiringOrders ? "Memeriksa..." : "Bersihkan Order >24 Jam"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1",
										children: [
											"ALL",
											"PENDING",
											"APPROVED",
											"REJECTED",
											"EXPIRED"
										].map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setStatusFilter(st),
											className: `min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${statusFilter === st ? "bg-blue-700 text-white" : "text-slate-600 hover:text-slate-900"}`,
											children: st === "ALL" ? "Semua" : st
										}, st))
									})
								]
							})]
						}),
						orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500",
							children: "Belum ada order untuk filter ini."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-slate-100",
							children: orders.map((ord) => {
								const isPending = ord.status === "PENDING";
								const isBusy = processingOrderId === ord.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-sm font-bold text-slate-900",
													children: ord.order_code
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													className: "text-slate-300",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-semibold text-blue-700",
													children: ord.package_name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													className: "text-slate-300",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-xs font-semibold tabular-nums text-slate-700",
													children: ord.amount_idr > 0 ? formatIDR(ord.amount_idr) : "Nego WA"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 text-xs text-slate-500",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-slate-700",
													children: ["HP/WA: ", formatWhatsAppDisplay(ord.no_wa)]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Dibuat: ", formatJakartaDateTime(ord.created_at)] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `inline-flex items-center gap-1 font-semibold ${ord.status === "APPROVED" ? "text-emerald-700" : ord.status === "PENDING" ? "text-amber-700" : ord.status === "REJECTED" ? "text-red-700" : "text-slate-500"}`,
													children: [
														ord.status === "APPROVED" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }),
														ord.status === "PENDING" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
														ord.status === "REJECTED" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5" }),
														ord.status === "EXPIRED" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }),
														ord.status
													]
												})
											]
										})]
									}), isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => handleApproveOrder(ord.id),
											className: "inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), isBusy ? "Memproses..." : "Setujui (Approve)"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => handleRejectOrder(ord.id),
											className: "inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5" }), "Tolak"]
										})]
									})]
								}, ord.id);
							})
						}),
						hasMoreOrders && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => loadData(statusFilter, false),
								disabled: loading,
								className: "min-h-[42px] rounded-xl border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
								children: loading ? "Memuat..." : "Muat 20 Order Berikutnya"
							})
						})
					]
				})]
			}),
			activeTab === "connections" && overview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-slate-900",
						children: "Koneksi Client & Integrasi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Salin kredensial server, kelola status kontrol darurat, dan pantau akses aplikasi client."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => loadData(statusFilter, true),
						disabled: loading,
						className: "inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${loading ? "animate-spin" : ""}` }), "Segarkan"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminConnectionsView, {
					token: session.token,
					settings: overview.settings,
					clients: Array.isArray(overview.clients) ? overview.clients : [],
					onRefresh: () => loadData(statusFilter, true),
					onAuthError: handleAuthError
				})]
			}),
			activeTab === "customers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminCustomersView, {
				token: session.token,
				onAuthError: handleAuthError
			}),
			activeTab === "packages" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-slate-900",
						children: "Kelola Paket & QR Pembayaran"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Atur harga, tarif %, poster promosi header, dan QR Code khusus tiap paket secara ringkas."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => loadData(statusFilter, true),
							disabled: loading,
							className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${loading ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Segarkan"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: openNewPackage,
							className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-800 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "Tambah Paket"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
					children: (overview?.packages || []).map((pkg) => {
						const pricing = computePackagePricing(pkg);
						const promoScheduleLabel = (pkg.promo_interval_minutes || 0) > 0 ? (pkg.promo_interval_minutes || 0) >= 60 && (pkg.promo_interval_minutes || 0) % 60 === 0 ? `Tiap ${(pkg.promo_interval_minutes || 0) / 60} jam` : `Tiap ${pkg.promo_interval_minutes} mnt` : "Selalu tampil";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `group flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all hover:border-slate-300 hover:shadow-xs ${pkg.is_active ? "border-slate-200" : "border-slate-200/80 opacity-80"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold uppercase tracking-wide text-slate-400",
											children: pkg.package_type === "COIN" ? `${pkg.coin_amount.toLocaleString("id-ID")} Coin Reguler` : pkg.package_type === "UNLIMITED" ? `${pkg.duration_months} Bulan Unlimited` : "Paket Kustom / Nego"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-0.5 truncate text-base font-bold text-slate-900",
											children: pkg.name
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `inline-flex items-center gap-1.5 text-[11px] font-semibold shrink-0 ${pkg.is_active ? "text-emerald-700" : "text-slate-400"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: `h-1.5 w-1.5 rounded-full ${pkg.is_active ? "bg-emerald-600" : "bg-slate-300"}`
										}), pkg.is_active ? "Aktif" : "Nonaktif"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3",
									children: pkg.package_type === "NEGO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xl font-extrabold text-blue-700",
										children: "Nego via WA Admin"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										pricing.hasAdjustments && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-xs text-slate-400 line-through tabular-nums",
											children: formatIDR(pricing.basePrice)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-2xl font-extrabold tracking-tight tabular-nums text-slate-900",
											children: formatIDR(pricing.finalPrice)
										}),
										pricing.hasAdjustments && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-0.5 text-[11px] font-medium text-slate-500",
											children: [
												pricing.discountPercent > 0 ? `Diskon ${pricing.discountPercent}%` : "",
												pricing.discountPercent > 0 && (pricing.serviceFeePercent > 0 || pricing.taxPercent > 0) ? " · " : "",
												pricing.serviceFeePercent > 0 ? `Layanan +${pricing.serviceFeePercent}%` : "",
												pricing.serviceFeePercent > 0 && pricing.taxPercent > 0 ? " · " : "",
												pricing.taxPercent > 0 ? `Pajak +${pricing.taxPercent}%` : ""
											]
										})
									] })
								}),
								pkg.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500",
									children: pkg.description
								}),
								pkg.promo_active && pkg.promo_poster_url || pkg.qr_code_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3.5 space-y-2 border-t border-slate-100 pt-3",
									children: [pkg.promo_active && pkg.promo_poster_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openEditPackage(pkg, "promo"),
										className: "flex w-full items-center gap-2.5 rounded-xl bg-slate-50 p-1.5 text-left transition-colors hover:bg-slate-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: pkg.promo_poster_url,
											alt: `Poster ${pkg.name}`,
											referrerPolicy: "no-referrer",
											className: "h-9 w-20 shrink-0 rounded-lg border border-slate-200 bg-white object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "truncate text-[11px] font-semibold text-emerald-700",
												children: "Poster Header Aktif"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "truncate text-[10.5px] text-slate-500",
												children: promoScheduleLabel
											})]
										})]
									}), pkg.qr_code_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openEditPackage(pkg, "qr"),
										className: "flex w-full items-center gap-2.5 rounded-xl bg-slate-50 p-1.5 text-left transition-colors hover:bg-slate-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: pkg.qr_code_url,
											alt: `QR ${pkg.name}`,
											referrerPolicy: "no-referrer",
											className: "h-9 w-9 shrink-0 rounded-lg border border-slate-200 bg-white object-contain p-0.5"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "truncate text-[11px] font-semibold text-slate-800",
												children: "QR Khusus Paket Terpasang"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "truncate text-[10.5px] text-slate-500",
												children: ["Nominal ", formatIDR(pricing.finalPrice)]
											})]
										})]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3.5 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pkg.package_type === "NEGO" ? "Pembelian via WhatsApp Admin" : "Menggunakan QR Global / Rekening" })]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "switch",
									"aria-checked": Boolean(pkg.promo_active),
									disabled: savingPkg,
									onClick: () => handleQuickTogglePromo(pkg),
									className: "inline-flex min-h-[38px] items-center gap-2 rounded-lg pr-2 text-left text-xs font-semibold text-slate-700 transition-opacity disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${pkg.promo_active ? "bg-emerald-600" : "bg-slate-300"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${pkg.promo_active ? "translate-x-4" : "translate-x-0.5"}` })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: pkg.promo_active ? "text-emerald-700" : "text-slate-500",
										children: "Promo Header"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openEditPackage(pkg, "details"),
									className: "inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" }), "Edit Paket"]
								})]
							})]
						}, pkg.id);
					})
				})]
			}),
			activeTab === "settings" && settingsForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-slate-900",
						children: "Pengaturan Server & Keamanan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Kelola rekening tujuan, QR Global, kuota coin default, notifikasi, dan akses admin."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => loadData(statusFilter, true, true),
						disabled: loading,
						className: "inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${loading ? "animate-spin" : ""}` }), "Segarkan"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveSettings,
						className: "space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-slate-900",
								children: "Pembayaran, Kuota & Kill-Switch Server"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-xs font-semibold text-slate-700",
											children: "Kode Server (Server ID Penghubung Client)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											value: settingsForm.server_code,
											onChange: (e) => setSettingsForm({
												...settingsForm,
												server_code: e.target.value
											}),
											className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mb-1 block text-xs font-semibold text-slate-700",
										children: "No. WhatsApp Admin Server (08...)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: settingsForm.admin_wa,
										onChange: (e) => setSettingsForm({
											...settingsForm,
											admin_wa: e.target.value
										}),
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mb-1 block text-xs font-semibold text-slate-700",
										children: "Nama Bank"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: settingsForm.bank_name,
										onChange: (e) => setSettingsForm({
											...settingsForm,
											bank_name: e.target.value
										}),
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mb-1 block text-xs font-semibold text-slate-700",
										children: "Nomor Rekening"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: settingsForm.bank_account_no,
										onChange: (e) => setSettingsForm({
											...settingsForm,
											bank_account_no: e.target.value
										}),
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mb-1 block text-xs font-semibold text-slate-700",
										children: "Atas Nama Rekening"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: settingsForm.bank_account_name,
										onChange: (e) => setSettingsForm({
											...settingsForm,
											bank_account_name: e.target.value
										}),
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mb-1 block text-xs font-semibold text-slate-700",
										children: "Default Coin Free / Bulan"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 0,
										value: settingsForm.default_free_coins,
										onChange: (e) => setSettingsForm({
											...settingsForm,
											default_free_coins: Number(e.target.value)
										}),
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mb-1 block text-xs font-semibold text-slate-700",
										children: "Default Coin Cadangan / 3 Bulan"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 0,
										value: settingsForm.default_cadangan_coins,
										onChange: (e) => setSettingsForm({
											...settingsForm,
											default_cadangan_coins: Number(e.target.value)
										}),
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm font-mono"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-slate-900",
											children: "QR Code Cadangan Global (Maks 300 KB)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500",
											children: "Dipakai jika paket tidak memiliki QR Code khusus."
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }),
												"Unggah QR",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "file",
													accept: "image/*",
													onChange: handleQrUpload,
													className: "hidden"
												})
											]
										})]
									}),
									qrSizeNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-emerald-700",
										children: qrSizeNote
									}),
									settingsForm.qr_code_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: settingsForm.qr_code_url,
											alt: "Preview QR Global",
											referrerPolicy: "no-referrer",
											className: "h-24 w-24 rounded-lg border border-slate-200 bg-white object-contain p-1"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setSettingsForm({
													...settingsForm,
													qr_code_url: ""
												});
												setQrSizeNote("");
											},
											className: "text-xs font-semibold text-red-700 hover:underline",
											children: "Hapus QR Global"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 rounded-xl border border-red-200 bg-red-50/40 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-xs font-bold text-red-900",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4" }), "Saklar Keamanan & Perlindungan Kode (Kill-Switch)"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3 rounded-xl border border-red-200/70 bg-white p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold text-slate-900",
												children: "Maintenance Mode (Transaksi Bebas Coin)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-[11px] leading-relaxed text-slate-500",
												children: "Seluruh transaksi & ekspor client tetap berjalan normal dan bebas potongan coin (0 coin)."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "switch",
											"aria-checked": settingsForm.maintenance_mode,
											onClick: () => setSettingsForm({
												...settingsForm,
												maintenance_mode: !settingsForm.maintenance_mode
											}),
											className: `relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${settingsForm.maintenance_mode ? "bg-red-600" : "bg-slate-300"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${settingsForm.maintenance_mode ? "translate-x-5" : "translate-x-0.5"}` })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3 rounded-xl border border-red-200/70 bg-white p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold text-slate-900",
												children: "Blokir Client Tidak Terotorisasi"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-[11px] leading-relaxed text-slate-500",
												children: "Tolak akses bila aplikasi APK/Web dimodifikasi atau tidak mengirim signature resmi."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "switch",
											"aria-checked": settingsForm.block_unauthorized_client,
											onClick: () => setSettingsForm({
												...settingsForm,
												block_unauthorized_client: !settingsForm.block_unauthorized_client
											}),
											className: `relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${settingsForm.block_unauthorized_client ? "bg-red-600" : "bg-slate-300"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${settingsForm.block_unauthorized_client ? "translate-x-5" : "translate-x-0.5"}` })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mb-1 block text-xs font-semibold text-slate-700",
										children: "Signature Integritas Resmi Client"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: settingsForm.client_app_signature,
										onChange: (e) => setSettingsForm({
											...settingsForm,
											client_app_signature: e.target.value
										}),
										className: "min-h-[40px] w-full rounded-xl border border-slate-300 bg-white px-3 text-xs font-mono"
									})] })
								]
							}),
							feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "alert",
								className: `rounded-xl border p-3.5 text-xs font-medium ${feedback.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"}`,
								children: feedback.text
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: savingSettings,
								className: "min-h-[46px] w-full rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60",
								children: savingSettings ? "Menyimpan..." : "Simpan Pengaturan Server"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-white",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold text-slate-900",
										children: "Notifikasi Order Android & Ping Harian Supabase"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "Kontrol izin notifikasi tray Android realtime dan ping harian otomatis untuk mencegah Supabase tertidur."
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleEnableApkNotifications,
											className: `inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${notifPerm === "granted" ? "border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-4 w-4" }), notifPerm === "granted" ? "Notif APK / Browser Aktif" : "Aktifkan Notif APK / Browser"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleTestOrderPopup,
											className: "inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-4 w-4" }), "Tes Pop-Up Order"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setSoundEnabled((prev) => !prev),
											"aria-label": soundEnabled ? "Matikan suara notifikasi" : "Nyalakan suara notifikasi",
											className: `inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${soundEnabled ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`,
											children: [soundEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4 text-emerald-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-4 w-4 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: soundEnabled ? "Suara Peringatan: ON" : "Suara Peringatan: OFF" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: pingingKeepalive,
											onClick: async () => {
												setPingingKeepalive(true);
												try {
													const res = await ensureDailyKeepalivePing(true);
													if (res) {
														setKeepaliveStatus(res);
														setFeedback({
															type: res.ok ? "success" : "error",
															text: res.detail
														});
													}
												} finally {
													setPingingKeepalive(false);
												}
											},
											className: "inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${pingingKeepalive ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pingingKeepalive ? "Mengirim Ping..." : "Tes Ping Server Sekarang" })]
										})
									]
								}),
								nativePopupCaps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold text-slate-800",
											children: "Izin Paksa Pop-Up Order di HP (Android APK)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openAndroidFullScreenIntentSettings(),
												className: `inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${nativePopupCaps.fullScreenIntentAllowed ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), nativePopupCaps.fullScreenIntentAllowed ? "Pop-Up Layar Penuh: Aktif" : "Izinkan Pop-Up Layar Penuh"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openAndroidOverlaySettings(),
												className: `inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${nativePopupCaps.overlayAllowed ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-blue-300 bg-blue-50 text-blue-800 hover:bg-blue-100"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3.5 w-3.5" }), nativePopupCaps.overlayAllowed ? "Tampil di Atas Aplikasi Lain: Aktif" : "Izinkan Tampil di Atas Aplikasi Lain"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] leading-relaxed text-slate-500",
											children: [
												"Aktifkan ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Tampil di Atas Aplikasi Lain" }),
												" agar HP otomatis memunculkan pop-up order ke depan layar meskipun Anda sedang membuka WhatsApp atau aplikasi lain."
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500",
									children: [
										"Mode koneksi: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-700",
											children: isSupabaseReady() ? "Cloud Supabase Realtime" : "Server Backend Express"
										}),
										keepaliveStatus?.checked_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											" ",
											"· Ping terakhir:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-slate-700",
												children: formatJakartaDateTime(keepaliveStatus.checked_at)
											})
										] })
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSaveCredentials,
							className: "h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold text-slate-900",
										children: "Ubah Username & Password Admin"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "Wajib memverifikasi password lama sebelum menyimpan hash baru."
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-semibold text-slate-700",
									children: "Password Lama"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									required: true,
									value: oldPassword,
									onChange: (e) => setOldPassword(e.target.value),
									className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-semibold text-slate-700",
									children: "Username Baru"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									minLength: 3,
									value: newUsername,
									onChange: (e) => setNewUsername(e.target.value),
									className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-semibold text-slate-700",
									children: "Password Baru (minimal 6 karakter)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									required: true,
									minLength: 6,
									value: newPassword,
									onChange: (e) => setNewPassword(e.target.value),
									className: "min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: savingCreds,
									className: "min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60",
									children: savingCreds ? "Memperbarui..." : "Perbarui Kredensial Admin"
								})
							]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: editingPkg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "pkg-modal-title",
				className: "fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4",
				onClick: (e) => {
					if (e.target === e.currentTarget && !savingPkg) closePackageModal();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.form, {
					onSubmit: handleSavePackage,
					initial: {
						opacity: 0,
						y: 28,
						scale: .98
					},
					animate: {
						opacity: 1,
						y: 0,
						scale: 1
					},
					exit: {
						opacity: 0,
						y: 20,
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
							className: "flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 sm:px-6 sm:py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									id: "pkg-modal-title",
									className: "truncate text-base font-bold text-slate-900",
									children: editingPkg.name ? `Edit Paket · ${editingPkg.name}` : "Tambah Paket Baru"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-xs text-slate-500",
									children: "Kelola info paket, poster promosi header, dan QR Code dalam satu jendela."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: savingPkg,
								onClick: closePackageModal,
								"aria-label": "Tutup jendela edit paket",
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-b border-slate-200 bg-slate-50/70 px-5 py-2.5 sm:px-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-1 rounded-xl bg-slate-200/70 p-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setPkgModalTab("details"),
										className: `flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${pkgModalTab === "details" ? "bg-white text-blue-700 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Detail & Harga" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setPkgModalTab("promo"),
										className: `flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${pkgModalTab === "promo" ? "bg-white text-blue-700 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-3.5 w-3.5 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Poster Promo" }),
											editingPkg.promo_active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												className: "h-1.5 w-1.5 rounded-full bg-emerald-600"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setPkgModalTab("qr"),
										className: `flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${pkgModalTab === "qr" ? "bg-white text-blue-700 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "h-3.5 w-3.5 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "QR Paket" }),
											editingPkg.qr_code_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												className: "h-1.5 w-1.5 rounded-full bg-blue-600"
											})
										]
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5",
							children: [
								pkgModalTab === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1.5 block text-xs font-semibold text-slate-700",
											children: "Tipe Paket"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1",
											children: [
												{
													id: "COIN",
													label: "Coin Reguler"
												},
												{
													id: "UNLIMITED",
													label: "Unlimited"
												},
												{
													id: "NEGO",
													label: "Nego WA"
												}
											].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setEditingPkg({
													...editingPkg,
													package_type: opt.id
												}),
												className: `min-h-[38px] rounded-lg px-2 text-xs font-semibold transition-colors whitespace-nowrap ${editingPkg.package_type === opt.id ? "bg-blue-700 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
												children: opt.label
											}, opt.id))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 gap-3.5 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: editingPkg.package_type === "NEGO" ? "sm:col-span-2" : "",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "mb-1 block text-xs font-semibold text-slate-700",
													children: "Nama Paket"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													required: true,
													placeholder: "Contoh: Paket Hemat 500 Coin",
													value: editingPkg.name,
													onChange: (e) => setEditingPkg({
														...editingPkg,
														name: e.target.value
													}),
													className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
												})]
											}), editingPkg.package_type !== "NEGO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-xs font-semibold text-slate-700",
												children: editingPkg.package_type === "COIN" ? "Jumlah Coin" : "Durasi (Bulan)"
											}), editingPkg.package_type === "COIN" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 0,
												value: editingPkg.coin_amount,
												onChange: (e) => setEditingPkg({
													...editingPkg,
													coin_amount: Number(e.target.value)
												}),
												className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 1,
												value: editingPkg.duration_months,
												onChange: (e) => setEditingPkg({
													...editingPkg,
													duration_months: Number(e.target.value)
												}),
												className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
											})] })]
										}),
										editingPkg.package_type === "NEGO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-blue-200 bg-blue-50/60 p-3.5 text-xs text-blue-950",
											children: [
												"Paket tipe ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Nego WA" }),
												" langsung menghubungkan Client ke WhatsApp Admin Server tanpa kalkulasi harga otomatis atau QR Code."
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-xs font-semibold text-slate-700",
												children: "Harga Dasar (Rp)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 0,
												value: editingPkg.price_idr,
												onChange: (e) => setEditingPkg({
													...editingPkg,
													price_idr: Number(e.target.value)
												}),
												className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono font-bold focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-3 gap-2.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "mb-1 block text-[11px] font-semibold text-slate-700",
														children: "Diskon (%)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 0,
														max: 100,
														step: "0.1",
														placeholder: "0%",
														value: discountInput,
														onChange: (e) => {
															const raw = e.target.value;
															setDiscountInput(raw);
															const parsed = raw.trim() === "" ? 0 : Math.min(Math.max(Number(raw) || 0, 0), 100);
															setEditingPkg({
																...editingPkg,
																discount_percent: parsed
															});
														},
														className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-xs font-mono placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "mb-1 block text-[11px] font-semibold text-slate-700",
														children: "Layanan (%)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 0,
														max: 100,
														step: "0.1",
														placeholder: "0%",
														value: serviceFeeInput,
														onChange: (e) => {
															const raw = e.target.value;
															setServiceFeeInput(raw);
															const parsed = raw.trim() === "" ? 0 : Math.min(Math.max(Number(raw) || 0, 0), 100);
															setEditingPkg({
																...editingPkg,
																service_fee_percent: parsed
															});
														},
														className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-xs font-mono placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "mb-1 block text-[11px] font-semibold text-slate-700",
														children: "Pajak (%)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 0,
														max: 100,
														step: "0.1",
														placeholder: "0%",
														value: taxInput,
														onChange: (e) => {
															const raw = e.target.value;
															setTaxInput(raw);
															const parsed = raw.trim() === "" ? 0 : Math.min(Math.max(Number(raw) || 0, 0), 100);
															setEditingPkg({
																...editingPkg,
																tax_percent: parsed
															});
														},
														className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-xs font-mono placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
													})] })
												]
											}),
											(() => {
												const pricing = computePackagePricing(editingPkg);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-[11px] text-slate-600",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"Dasar ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-mono text-slate-900",
															children: formatIDR(pricing.basePrice)
														}),
														pricing.discountPercent > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
															" · ",
															"Diskon ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																className: "font-mono text-emerald-700",
																children: ["-", formatIDR(pricing.discountAmount)]
															})
														] }),
														pricing.serviceFeePercent > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
															" · ",
															"Layanan ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																className: "font-mono text-slate-900",
																children: ["+", formatIDR(pricing.serviceFeeAmount)]
															})
														] }),
														pricing.taxPercent > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
															" · ",
															"Pajak ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																className: "font-mono text-slate-900",
																children: ["+", formatIDR(pricing.taxAmount)]
															})
														] })
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-xs font-extrabold text-blue-700",
														children: formatIDR(pricing.finalPrice)
													})]
												});
											})()
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-xs font-semibold text-slate-700",
											children: "Deskripsi Singkat"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Keterangan manfaat paket untuk ditampilkan di Pusat Coin",
											value: editingPkg.description,
											onChange: (e) => setEditingPkg({
												...editingPkg,
												description: e.target.value
											}),
											className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-blue-700 focus:outline-none"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-3.5 py-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-slate-900",
												children: "Tampilkan Paket di Pusat Coin"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-500",
												children: "Jika dimatikan, paket disembunyikan dari halaman pembelian Client."
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												role: "switch",
												"aria-checked": editingPkg.is_active,
												onClick: () => setEditingPkg({
													...editingPkg,
													is_active: !editingPkg.is_active
												}),
												className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${editingPkg.is_active ? "bg-blue-700" : "bg-slate-300"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${editingPkg.is_active ? "translate-x-5" : "translate-x-0.5"}` })
											})]
										})
									]
								}),
								pkgModalTab === "promo" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-slate-900",
											children: "Aktifkan Poster Promosi Header Client"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-slate-500",
											children: "Poster berjalan dari kanan ke kiri di header notifikasi Client & mengarah ke paket ini saat diklik."
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "switch",
											"aria-checked": Boolean(editingPkg.promo_active),
											onClick: () => setEditingPkg({
												...editingPkg,
												promo_active: !editingPkg.promo_active
											}),
											className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${editingPkg.promo_active ? "bg-emerald-600" : "bg-slate-300"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${editingPkg.promo_active ? "translate-x-5" : "translate-x-0.5"}` })
										})]
									}), editingPkg.promo_active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-bold text-slate-900",
													children: "Gambar Poster Promosi"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-slate-500",
													children: [
														"Ideal: ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-slate-700",
															children: "1200 × 300 px"
														}),
														" (4:1), otomatis dikompresi maks 380 KB."
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap shrink-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }),
														editingPkg.promo_poster_url ? "Ganti Poster" : "Unggah Poster",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															accept: "image/*",
															onChange: handlePackagePosterUpload,
															className: "hidden"
														})
													]
												})]
											}),
											pkgPosterNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-medium text-emerald-700",
												children: pkgPosterNote
											}),
											editingPkg.promo_poster_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: editingPkg.promo_poster_url,
													alt: `Poster Promosi ${editingPkg.name}`,
													referrerPolicy: "no-referrer",
													onLoad: (e) => {
														const w = e.currentTarget.naturalWidth;
														const h = e.currentTarget.naturalHeight;
														const url = editingPkg.promo_poster_url || "";
														const approxKb = url.startsWith("data:") ? Math.round(url.length * 3 / 4 / 1024) : 0;
														if (w > 0 && h > 0) setPkgPosterMeta((prev) => prev && prev.width === w && prev.height === h ? prev : {
															width: w,
															height: h,
															sizeKb: approxKb || prev?.sizeKb || 0
														});
													},
													className: "h-24 w-full rounded-xl border border-slate-200 bg-white object-cover"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 text-[11px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono font-semibold text-slate-600",
														children: pkgPosterMeta ? `${pkgPosterMeta.width} × ${pkgPosterMeta.height} px${pkgPosterMeta.sizeKb > 0 ? ` · ${pkgPosterMeta.sizeKb} KB` : ""}` : "Poster siap ditampilkan"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setEditingPkg({
																...editingPkg,
																promo_poster_url: ""
															});
															setPkgPosterNote("");
															setPkgPosterMeta(null);
														},
														className: "inline-flex items-center gap-1 font-semibold text-red-700 hover:underline",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }), "Hapus Poster"]
													})]
												})]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-center text-xs font-medium text-amber-700 py-2",
												children: "Belum ada poster terpasang. Pilih gambar poster di atas."
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2.5 rounded-xl border border-slate-200 p-3.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold text-slate-900",
												children: "Jadwal Kemunculan di Header Client"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-1.5",
												children: [
													{
														label: "Selalu Tampil",
														mins: 0
													},
													{
														label: "Tiap 15 Menit",
														mins: 15
													},
													{
														label: "Tiap 30 Menit",
														mins: 30
													},
													{
														label: "Tiap 1 Jam",
														mins: 60
													}
												].map((preset) => {
													const active = (editingPkg.promo_interval_minutes || 0) === preset.mins;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															syncPromoIntervalFromMinutes(preset.mins);
															setEditingPkg({
																...editingPkg,
																promo_interval_minutes: preset.mins
															});
														},
														className: `min-h-[34px] rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${active ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
														children: preset.label
													}, preset.mins);
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 pt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 0,
													max: 10080,
													placeholder: "Kustom (0 = selalu)",
													value: promoIntervalInput,
													onChange: (e) => {
														const raw = e.target.value;
														setPromoIntervalInput(raw);
														const num = raw.trim() === "" ? 0 : Math.max(Math.trunc(Number(raw) || 0), 0);
														const mins = promoIntervalUnit === "HOURS" ? num * 60 : num;
														setEditingPkg({
															...editingPkg,
															promo_interval_minutes: mins
														});
													},
													className: "min-h-[40px] flex-1 rounded-xl border border-slate-300 bg-white px-3 text-xs font-mono text-slate-900 placeholder:text-slate-400"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: promoIntervalUnit,
													onChange: (e) => {
														const nextUnit = e.target.value;
														setPromoIntervalUnit(nextUnit);
														const num = promoIntervalInput.trim() === "" ? 0 : Math.max(Math.trunc(Number(promoIntervalInput) || 0), 0);
														const mins = nextUnit === "HOURS" ? num * 60 : num;
														setEditingPkg({
															...editingPkg,
															promo_interval_minutes: mins
														});
													},
													className: "min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "MINUTES",
														children: "Menit Sekali"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "HOURS",
														children: "Jam Sekali"
													})]
												})]
											})
										]
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-dashed border-slate-200 py-8 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mx-auto h-6 w-6 text-slate-300" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-xs font-semibold text-slate-700",
												children: "Post Promosi Sedang Nonaktif"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-[11px] text-slate-500",
												children: "Nyalakan saklar di atas untuk mengunggah poster banner promosi."
											})
										]
									})]
								}),
								pkgModalTab === "qr" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-center space-y-3",
										children: [editingPkg.qr_code_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: editingPkg.qr_code_url,
												alt: `QR ${editingPkg.name}`,
												referrerPolicy: "no-referrer",
												className: "h-44 w-44 rounded-2xl border border-slate-200 bg-white object-contain p-2 shadow-xs"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }),
														"Ganti QR Paket",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															accept: "image/*",
															onChange: handlePackageQrUpload,
															className: "hidden"
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														setEditingPkg({
															...editingPkg,
															qr_code_url: ""
														});
														setPkgQrNote("");
													},
													className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), "Hapus QR"]
												})]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center gap-3 py-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "h-6 w-6" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-bold text-slate-900",
													children: [
														"QR Code Khusus Paket (",
														formatIDR(computePackagePricing(editingPkg).finalPrice),
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 max-w-sm text-[11px] text-slate-500",
													children: "Otomatis dikompresi maks 300 KB. Jika kosong, sistem otomatis memakai QR Global dari Pengaturan Server."
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }),
														"Unggah QR Khusus Paket",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															accept: "image/*",
															onChange: handlePackageQrUpload,
															className: "hidden"
														})
													]
												})
											]
										}), pkgQrNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium text-emerald-700",
											children: pkgQrNote
										})]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 border-t border-slate-200 bg-slate-50/90 px-5 py-3.5 sm:px-6",
							children: [feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "alert",
								className: `rounded-xl border px-3.5 py-2.5 text-xs font-medium ${feedback.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"}`,
								children: feedback.text
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10.5px] font-semibold uppercase tracking-wide text-slate-400",
										children: "Total Akhir"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-mono text-sm font-extrabold tabular-nums text-blue-700",
										children: editingPkg.package_type === "NEGO" ? "Nego WA" : formatIDR(computePackagePricing(editingPkg).finalPrice)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: savingPkg,
										onClick: closePackageModal,
										className: "min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100",
										children: "Batal"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: savingPkg,
										className: "inline-flex min-h-[42px] items-center justify-center rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-800 disabled:opacity-60",
										children: savingPkg ? "Menyimpan..." : "Simpan Paket"
									})]
								})]
							})]
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: popupOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "popup-order-title",
				className: "fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 backdrop-blur-xs sm:items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 20,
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
						scale: .97
					},
					transition: {
						duration: .16,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 bg-red-600 px-5 py-4 text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-9 w-9 shrink-0 animate-pulse items-center justify-center rounded-xl bg-white/20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "popup-order-title",
								className: "text-sm font-bold",
								children: popupOrder.id === "__TEST_POPUP__" ? "Simulasi Pop-Up Order Masuk" : "Order Coin Baru Masuk"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-red-100",
								children: popupOrder.id === "__TEST_POPUP__" ? "Pratinjau pop-up order aktif di perangkat Anda" : pendingCount > 1 ? `${pendingCount} order pending menunggu persetujuan` : "Segera verifikasi pembayaran client"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPopupOrder(null),
							"aria-label": "Tutup pop-up notifikasi",
							className: "flex h-9 w-9 items-center justify-center rounded-lg text-red-100 transition-colors hover:bg-white/15 hover:text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500",
										children: "Kode Order"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-bold text-slate-900",
										children: popupOrder.order_code
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500",
										children: "Paket Dipilih"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-blue-700",
										children: popupOrder.package_name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500",
										children: "Nominal"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-bold tabular-nums text-slate-900",
										children: popupOrder.amount_idr > 0 ? formatIDR(popupOrder.amount_idr) : "Nego via WA"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500",
										children: "No. HP / WA Client"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold text-slate-900",
										children: formatWhatsAppDisplay(popupOrder.no_wa)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500",
										children: "Waktu Masuk"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-700",
										children: formatJakartaDateTime(popupOrder.created_at)
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: processingOrderId === popupOrder.id,
								onClick: () => handleApproveOrder(popupOrder.id),
								className: "inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), popupOrder.id === "__TEST_POPUP__" ? "Tutup Simulasi" : processingOrderId === popupOrder.id ? "Memproses..." : "Setujui Sekarang"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setPopupOrder(null);
									switchTab("orders");
									setStatusFilter("PENDING");
								},
								className: "inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50",
								children: "Tinjau Order"
							})]
						})]
					})]
				})
			}) })
		]
	});
};
// src/components/ClientPromoBanner.tsx
var PROMO_LAST_SHOWN_PREFIX = "mahika_promo_last_shown_";
var TIMED_PROMO_WINDOW_MS = 3e4;
function readLastShownMs(pkgId) {
	try {
		return Number(localStorage.getItem(`${PROMO_LAST_SHOWN_PREFIX}${pkgId}`) || "0") || 0;
	} catch {
		return 0;
	}
}
function writeLastShownMs(pkgId, ms) {
	try {
		localStorage.setItem(`${PROMO_LAST_SHOWN_PREFIX}${pkgId}`, String(ms));
	} catch {}
}
var ClientPromoBanner = ({ onSelectPromoPackage }) => {
	const [promoPackages, setPromoPackages] = (0, import_react.useState)(() => {
		const snap = readClientCloudSnapshot();
		return (Array.isArray(snap?.packages) ? snap.packages : []).filter((p) => p.is_active && Boolean(p.promo_active) && Boolean(p.promo_poster_url));
	});
	const visibleUntilRef = (0, import_react.useRef)({});
	const [tick, setTick] = (0, import_react.useState)(0);
	const evaluateSchedule = (0, import_react.useCallback)((packages) => {
		const now = Date.now();
		let changed = false;
		for (const pkg of packages) {
			const intervalMins = Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0);
			if (intervalMins <= 0) continue;
			const until = visibleUntilRef.current[pkg.id] || 0;
			if (until > now) continue;
			if (until > 0 && until <= now) {
				visibleUntilRef.current[pkg.id] = 0;
				changed = true;
			}
			const lastShown = readLastShownMs(pkg.id);
			const intervalMs = intervalMins * 6e4;
			if (!lastShown || now - lastShown >= intervalMs) {
				visibleUntilRef.current[pkg.id] = now + TIMED_PROMO_WINDOW_MS;
				writeLastShownMs(pkg.id, now);
				changed = true;
			}
		}
		if (changed) setTick((t) => t + 1);
	}, []);
	const loadPromoPackages = (0, import_react.useCallback)(async (forceRefresh = false) => {
		try {
			const pkgs = await fetchActivePackages(forceRefresh);
			const list = (Array.isArray(pkgs) ? pkgs : []).filter((p) => p.is_active && Boolean(p.promo_active) && Boolean(p.promo_poster_url));
			setPromoPackages(list);
			evaluateSchedule(list);
		} catch {
			const snap = readClientCloudSnapshot();
			if (snap && Array.isArray(snap.packages)) {
				const list = snap.packages.filter((p) => p.is_active && Boolean(p.promo_active) && Boolean(p.promo_poster_url));
				setPromoPackages(list);
				evaluateSchedule(list);
			}
		}
	}, [evaluateSchedule]);
	(0, import_react.useEffect)(() => {
		loadPromoPackages(false);
		const unsub = subscribeClientCloudSync((payload) => {
			if (payload.event === "CONFIG_UPDATED") visibleUntilRef.current = {};
			loadPromoPackages(payload.event === "CONFIG_UPDATED");
		});
		return () => {
			unsub();
		};
	}, [loadPromoPackages]);
	(0, import_react.useEffect)(() => {
		evaluateSchedule(promoPackages);
		const timer = window.setInterval(() => {
			evaluateSchedule(promoPackages);
			setTick((t) => t + 1);
		}, 5e3);
		return () => window.clearInterval(timer);
	}, [promoPackages, evaluateSchedule]);
	const visiblePackages = (0, import_react.useMemo)(() => {
		const now = Date.now();
		return promoPackages.filter((pkg) => {
			if (Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0) <= 0) return true;
			return (visibleUntilRef.current[pkg.id] || 0) > now;
		});
	}, [promoPackages, tick]);
	const hasOnlyTimedPromos = (0, import_react.useMemo)(() => visiblePackages.length > 0 && visiblePackages.every((p) => Math.max(Math.trunc(Number(p.promo_interval_minutes) || 0), 0) > 0), [visiblePackages]);
	const handleDismissTimedPromos = () => {
		const now = Date.now();
		for (const pkg of visiblePackages) if (Math.max(Math.trunc(Number(pkg.promo_interval_minutes) || 0), 0) > 0) {
			visibleUntilRef.current[pkg.id] = 0;
			writeLastShownMs(pkg.id, now);
		}
		setTick((t) => t + 1);
	};
	if (visiblePackages.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "region",
		"aria-label": "Notifikasi Poster Promosi Paket",
		className: "promo-marquee-container relative w-full overflow-hidden border-t border-slate-200/70 bg-transparent py-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "promo-marquee-track gap-6",
			children: visiblePackages.map((pkg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onSelectPromoPackage(pkg),
				title: `Klik untuk beli ${pkg.name}`,
				"aria-label": `Promosi ${pkg.name} - Klik untuk menuju pembelian paket`,
				className: "group relative shrink-0 overflow-hidden rounded-lg bg-transparent ring-1 ring-slate-200/80 transition-transform hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-blue-500",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: pkg.promo_poster_url,
					alt: `Poster Promosi ${pkg.name}`,
					referrerPolicy: "no-referrer",
					className: "block h-11 w-auto max-w-[240px] object-cover sm:h-12 sm:max-w-[280px]"
				})
			}, pkg.id))
		}), hasOnlyTimedPromos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: handleDismissTimedPromos,
			"aria-label": "Tutup sementara banner promosi",
			title: "Tutup sementara hingga jadwal berikutnya",
			className: "absolute right-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 ring-1 ring-slate-300 shadow-xs hover:bg-slate-100",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
		})]
	});
};
// src/components/ErrorBoundary.tsx
function clearRuntimeCaches(includeSession) {
	const localKeys = [
		"cs_dashboard_cache_v2",
		"cs_dashboard_cache_v3",
		"cs_packages_cache_v2",
		"cs_packages_cache_v3",
		"cs_active_route_v1",
		"cs_active_admin_tab_v1"
	];
	if (includeSession) localKeys.push("cs_admin_session_v1");
	localKeys.forEach((key) => {
		try {
			localStorage.removeItem(key);
		} catch {}
		try {
			sessionStorage.removeItem(key);
		} catch {}
	});
}
var ErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.state = {
			hasError: false,
			message: ""
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			message: error?.message || "Terjadi gangguan tampilan sementara."
		};
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-h-screen items-center justify-center bg-slate-50 p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-lg font-bold text-slate-900",
						children: "Aplikasi Mengalami Gangguan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-slate-600",
						children: this.state.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								clearRuntimeCaches(false);
								window.location.reload();
							},
							className: "inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" }), "Muat Ulang Aplikasi"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								clearRuntimeCaches(true);
								window.location.reload();
							},
							className: "inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
							children: "Reset Sesi & Muat Ulang"
						})]
					})
				]
			})
		});
		return this.props.children;
	}
};
// src/hooks/usePWAInstall.ts
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(false);
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const isStandalone = Boolean(window.matchMedia?.("(display-mode: standalone)")?.matches) || window.navigator.standalone === true;
		setIsInstalled(isStandalone);
		const ua = (window.navigator?.userAgent || "").toLowerCase();
		setIsIOS(/iphone|ipad|ipod/.test(ua) && !window.MSStream);
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
		};
		const handleAppInstalled = () => {
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
		};
	}, []);
	const install = async () => {
		if (!deferredPrompt) return false;
		await deferredPrompt.prompt();
		const { outcome } = await deferredPrompt.userChoice;
		if (outcome === "accepted") {
			setIsInstalled(true);
			setDeferredPrompt(null);
			return true;
		}
		return false;
	};
	return {
		isInstallable: !!deferredPrompt,
		isInstalled,
		isIOS,
		install
	};
}
// src/components/PWAInstallButton.tsx
var PWAInstallButton = () => {
	const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
	const [showIOSGuide, setShowIOSGuide] = (0, import_react.useState)(false);
	if (isInstalled) return null;
	if (isInstallable) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: install,
		className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 whitespace-nowrap shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pasang App" })]
	});
	if (isIOS) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setShowIOSGuide(true),
		className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pasang di iOS" })]
	}), showIOSGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-slate-900",
						children: "Pasang di Layar Utama"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowIOSGuide(false),
						"aria-label": "Tutup panduan",
						className: "flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2.5 text-xs leading-relaxed text-slate-600",
					children: [
						"1. Ketuk tombol ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Bagikan (Share)" }),
						" di Safari.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"2. Gulir ke bawah lalu pilih ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Tambahkan ke Layar Utama" }),
						" untuk memasang ikon Mahika Tech (Server Koin)."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowIOSGuide(false),
					className: "mt-4 min-h-[40px] w-full rounded-xl bg-blue-700 py-2 text-xs font-semibold text-white hover:bg-blue-800",
					children: "Mengerti"
				})
			]
		})
	})] });
	return null;
};
// src/App.tsx
var ClientDashboardView = (0, import_react.lazy)(() => __vitePreload(() => import("./B6cHaVqD.js").then((m) => ({ default: m.ClientDashboardView })), __vite__mapDeps([3,4,5,6,1,7,8,9])));
var PusatCoinView = (0, import_react.lazy)(() => __vitePreload(() => import("./BKcIr9xN.js").then((m) => ({ default: m.PusatCoinView })), __vite__mapDeps([10,4,5,6,1,7,9,8])));
var DocumentationView = (0, import_react.lazy)(() => __vitePreload(() => import("./B3VmpTL1.js").then((m) => ({ default: m.DocumentationView })), __vite__mapDeps([11,4,5,6,1,7])));
var ADMIN_SESSION_STORAGE_KEY = "cs_admin_session_v1";
var ACTIVE_ROUTE_STORAGE_KEY = "cs_active_route_v1";
var ACTIVE_ADMIN_TAB_STORAGE_KEY = "cs_active_admin_tab_v1";
function clearLegacyClientWaStorage() {
	try {
		localStorage.removeItem("cs_active_client_wa_v2");
		localStorage.removeItem("cs_active_client_wa_v1");
	} catch {}
	try {
		sessionStorage.removeItem("cs_active_client_wa_v2");
		sessionStorage.removeItem("cs_active_client_wa_v1");
	} catch {}
	try {
		if (typeof document !== "undefined") document.cookie = "cs_active_client_wa_v2=; path=/; max-age=0; SameSite=Lax";
	} catch {}
}
function readSavedAdminSession() {
	try {
		const raw = localStorage.getItem(ADMIN_SESSION_STORAGE_KEY) || sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed && typeof parsed.token === "string" && parsed.token.length >= 16 && parsed.username) return parsed;
	} catch {}
	return null;
}
function readSavedRoute() {
	try {
		const raw = localStorage.getItem(ACTIVE_ROUTE_STORAGE_KEY);
		if (raw === "admin" || raw === "client" || raw === "pusat-coin" || raw === "docs") return raw;
	} catch {}
	return "admin";
}
function readSavedAdminTab() {
	try {
		const raw = localStorage.getItem(ACTIVE_ADMIN_TAB_STORAGE_KEY);
		if (raw === "dashboard" || raw === "orders" || raw === "customers" || raw === "packages" || raw === "connections" || raw === "settings") return raw;
	} catch {}
	return "dashboard";
}
var ADMIN_TAB_LABELS = {
	dashboard: "Dashboard",
	orders: "Order Masuk",
	customers: "Pelanggan",
	packages: "Paket & QR Code",
	connections: "Koneksi Client",
	settings: "Pengaturan Server"
};
function App() {
	const [route, setRoute] = (0, import_react.useState)(readSavedRoute);
	const [adminTab, setAdminTab] = (0, import_react.useState)(readSavedAdminTab);
	const [adminSession, setAdminSession] = (0, import_react.useState)(readSavedAdminSession);
	const [dbDisconnectNotice, setDbDisconnectNotice] = (0, import_react.useState)(null);
	const [pendingOrderCount, setPendingOrderCount] = (0, import_react.useState)(0);
	const [activeWa, setActiveWa] = (0, import_react.useState)("");
	const [activeEmail, setActiveEmail] = (0, import_react.useState)("");
	const [highlightedPkgId, setHighlightedPkgId] = (0, import_react.useState)(null);
	const [promoClickSeq, setPromoClickSeq] = (0, import_react.useState)(0);
	const [desktopSidebarOpen, setDesktopSidebarOpen] = (0, import_react.useState)(true);
	const [mobileDrawerOpen, setMobileDrawerOpen] = (0, import_react.useState)(false);
	const [isOnline, setIsOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	const checkingConnRef = (0, import_react.useRef)(false);
	const checkDatabaseConnection = (0, import_react.useCallback)(async () => {
		if (typeof navigator !== "undefined" && !navigator.onLine) {
			setIsOnline(false);
			setDbDisconnectNotice("Koneksi internet perangkat terputus. Sambungkan jaringan lalu coba kembali.");
			return;
		}
		if (checkingConnRef.current) return;
		checkingConnRef.current = true;
		try {
			let ping = await pingServerKeepalive();
			if (!ping.ok && (typeof navigator === "undefined" || navigator.onLine)) {
				await new Promise((r) => window.setTimeout(r, 1200));
				ping = await pingServerKeepalive();
			}
			if (!ping.ok) setDbDisconnectNotice(ping.detail || "Koneksi ke database Supabase terputus.");
			else {
				setDbDisconnectNotice(null);
				ensureDailyKeepalivePing(false);
			}
		} finally {
			checkingConnRef.current = false;
		}
	}, []);
	(0, import_react.useEffect)(() => {
		let disposed = false;
		completePendingCacheSweep();
		clearLegacyClientWaStorage();
		let swControllerChanged = false;
		const handleSwControllerChange = () => {
			if (swControllerChanged) return;
			swControllerChanged = true;
			window.location.reload();
		};
		try {
			if ("serviceWorker" in navigator) {
				if (isCapacitorNative()) {
					navigator.serviceWorker.getRegistrations().then((regs) => {
						regs.forEach((reg) => reg.unregister().catch(() => {}));
					}).catch(() => {});
					if ("caches" in window) caches.keys().then((names) => {
						names.forEach((name) => caches.delete(name).catch(() => {}));
					}).catch(() => {});
				} else {
					navigator.serviceWorker.addEventListener("controllerchange", handleSwControllerChange);
					navigator.serviceWorker.register("/sw.js", {
						scope: "/",
						updateViaCache: "none"
					}).then((reg) => reg.update().catch(() => {})).catch(() => {});
				}
			}
		} catch {}
		hydrateSupabaseConfigFromServer(false).then(() => {
			if (!disposed) checkDatabaseConnection();
		});
		const unsubDbDisconnect = subscribeDatabaseDisconnected((reason) => {
			if (disposed) return;
			setDbDisconnectNotice(reason);
		});
		const unsubSupabaseCfg = subscribeSupabaseConfigChange(() => {
			if (disposed) return;
			const currentSaved = readSavedAdminSession();
			setAdminSession(currentSaved);
		});
		const goOnline = () => {
			setIsOnline(true);
			checkDatabaseConnection();
		};
		const goOffline = () => {
			setIsOnline(false);
			setDbDisconnectNotice("Koneksi internet terputus.");
		};
		const handleWindowFocus = () => {
			checkDatabaseConnection();
		};
		const handleVisibilityChange = () => {
			if (document.visibilityState === "hidden") clearAppCaches({ preserveNavigation: true });
			else if (document.visibilityState === "visible") checkDatabaseConnection();
		};
		const handleCloseCacheClear = () => {
			clearAppCaches({ preserveNavigation: false });
		};
		window.addEventListener("online", goOnline);
		window.addEventListener("offline", goOffline);
		window.addEventListener("focus", handleWindowFocus);
		document.addEventListener("visibilitychange", handleVisibilityChange);
		window.addEventListener("pagehide", handleCloseCacheClear);
		window.addEventListener("beforeunload", handleCloseCacheClear);
		window.addEventListener("unload", handleCloseCacheClear);
		const intervalId = window.setInterval(() => {
			if (document.visibilityState === "visible") checkDatabaseConnection();
		}, 3e4);
		let capAppHandle = null;
		if (isCapacitorNative()) App$1.addListener("appStateChange", ({ isActive }) => {
			if (!isActive) clearAppCaches({ preserveNavigation: true });
			else {
				completePendingCacheSweep();
				checkDatabaseConnection();
			}
		}).then((handle) => {
			if (disposed) handle.remove().catch(() => {});
			else capAppHandle = handle;
		}).catch(() => {});
		return () => {
			disposed = true;
			unsubDbDisconnect();
			unsubSupabaseCfg();
			window.removeEventListener("online", goOnline);
			window.removeEventListener("offline", goOffline);
			window.removeEventListener("focus", handleWindowFocus);
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			window.removeEventListener("pagehide", handleCloseCacheClear);
			window.removeEventListener("beforeunload", handleCloseCacheClear);
			window.removeEventListener("unload", handleCloseCacheClear);
			window.clearInterval(intervalId);
			try {
				if ("serviceWorker" in navigator) navigator.serviceWorker.removeEventListener("controllerchange", handleSwControllerChange);
			} catch {}
			if (capAppHandle) capAppHandle.remove().catch(() => {});
		};
	}, [checkDatabaseConnection]);
	const handleChangeActiveWa = (normalizedWa) => {
		setActiveWa(normalizedWa);
	};
	const handleChangeActiveEmail = (normalizedEmail) => {
		setActiveEmail(normalizedEmail);
	};
	const handleToggleSidebar = () => {
		if (typeof window !== "undefined" && window.innerWidth < 1024) setMobileDrawerOpen((prev) => !prev);
		else setDesktopSidebarOpen((prev) => !prev);
	};
	const navigateTo = (nextRoute, nextAdminTab) => {
		setRoute(nextRoute);
		try {
			localStorage.setItem(ACTIVE_ROUTE_STORAGE_KEY, nextRoute);
		} catch {}
		if (nextAdminTab) {
			setAdminTab(nextAdminTab);
			try {
				localStorage.setItem(ACTIVE_ADMIN_TAB_STORAGE_KEY, nextAdminTab);
			} catch {}
		}
		setMobileDrawerOpen(false);
	};
	const handleLogout = () => {
		clearAppCaches({
			preserveNavigation: false,
			includeAuth: true
		});
		setAdminSession(null);
		setPendingOrderCount(0);
		setDbDisconnectNotice(null);
		setRoute("admin");
		setAdminTab("dashboard");
		setMobileDrawerOpen(false);
	};
	const currentBreadcrumb = (() => {
		if (!adminSession) return "Login Admin Server";
		if (route === "admin") return `Admin / ${ADMIN_TAB_LABELS[adminTab]}`;
		if (route === "client") return "Area Client / Dashboard Client";
		if (route === "pusat-coin") return "Area Client / Pusat Coin";
		return "Sistem / Dokumentasi & SQL";
	})();
	const navItemClass = (active) => `group flex min-h-[42px] w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-[13px] font-semibold transition-all whitespace-nowrap ${active ? "bg-blue-700 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100/90 hover:text-slate-900"}`;
	const sidebarContent = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col justify-between px-3.5 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			"aria-label": "Menu Navigasi Utama",
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-3 pb-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-400",
							children: "Menu Utama"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => navigateTo("admin", "dashboard"),
							className: navItemClass(route === "admin" && adminTab === "dashboard"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: `h-4 w-4 shrink-0 ${route === "admin" && adminTab === "dashboard" ? "text-white" : "text-slate-400 group-hover:text-blue-700"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dashboard" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => navigateTo("admin", "orders"),
							className: navItemClass(route === "admin" && adminTab === "orders"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: `h-4 w-4 shrink-0 ${route === "admin" && adminTab === "orders" ? "text-white" : "text-slate-400 group-hover:text-blue-700"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Order Masuk" })]
							}), pendingOrderCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `inline-flex min-w-[20px] items-center justify-center rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${route === "admin" && adminTab === "orders" ? "bg-white/20 text-white" : "bg-red-600 text-white"}`,
								children: pendingOrderCount
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => navigateTo("admin", "customers"),
							className: navItemClass(route === "admin" && adminTab === "customers"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: `h-4 w-4 shrink-0 ${route === "admin" && adminTab === "customers" ? "text-white" : "text-slate-400 group-hover:text-blue-700"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pelanggan" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => navigateTo("admin", "packages"),
							className: navItemClass(route === "admin" && adminTab === "packages"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: `h-4 w-4 shrink-0 ${route === "admin" && adminTab === "packages" ? "text-white" : "text-slate-400 group-hover:text-blue-700"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Paket & QR Code" })]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 border-t border-slate-100 pt-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-3 pb-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-400",
							children: "Server & Integrasi"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => navigateTo("admin", "connections"),
							className: navItemClass(route === "admin" && adminTab === "connections"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: `h-4 w-4 shrink-0 ${route === "admin" && adminTab === "connections" ? "text-white" : "text-slate-400 group-hover:text-blue-700"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Koneksi Client" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => navigateTo("admin", "settings"),
							className: navItemClass(route === "admin" && adminTab === "settings"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: `h-4 w-4 shrink-0 ${route === "admin" && adminTab === "settings" ? "text-white" : "text-slate-400 group-hover:text-blue-700"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pengaturan Server" })]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 border-t border-slate-100 pt-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-3 pb-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-400",
							children: "Client & Panduan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => navigateTo("client"),
							className: navItemClass(route === "client"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonitorSmartphone, { className: `h-4 w-4 shrink-0 ${route === "client" ? "text-white" : "text-slate-400 group-hover:text-blue-700"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dashboard Client" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => navigateTo("pusat-coin"),
							className: navItemClass(route === "pusat-coin"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: `h-4 w-4 shrink-0 ${route === "pusat-coin" ? "text-white" : "text-slate-400 group-hover:text-blue-700"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pusat Coin" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => navigateTo("docs"),
							className: navItemClass(route === "docs"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: `h-4 w-4 shrink-0 ${route === "docs" ? "text-white" : "text-slate-400 group-hover:text-blue-700"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dokumentasi & SQL" })]
							})
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 space-y-3 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 text-xs text-slate-600",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-semibold text-slate-900",
						children: adminSession?.username
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-mono text-[11px] text-slate-500",
						children: "Mahika Tech (Server Koin)"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: handleLogout,
				className: "flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Keluar Sesi" })]
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-slate-50 text-slate-900 flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-14 items-center justify-between gap-4 px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [
							adminSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleToggleSidebar,
								"aria-label": "Sembunyikan atau tampilkan sidebar",
								title: "Sembunyikan / Tampilkan Sidebar",
								className: "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#dashboard",
								onClick: (e) => {
									e.preventDefault();
									if (adminSession) navigateTo("admin", "dashboard");
								},
								className: "flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-blue-700 whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-9 w-9 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/assets/aistudio/Gemini_Generated_Image_au5s1bau5s1bau5s_1f15be80.jfif",
										alt: "Mahika Tech (Server Koin)",
										className: "h-full w-full scale-[1.52] object-cover object-center"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-baseline gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display font-extrabold text-blue-700",
										children: ["Mahika ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-red-600",
											children: "Tech"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden text-xs font-semibold text-slate-500 sm:inline",
										children: "(Server Koin)"
									})]
								})]
							}),
							adminSession && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden items-center gap-3 md:flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "h-4 w-px bg-slate-200"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-xs font-medium text-slate-500",
									children: currentBreadcrumb
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, {}), adminSession && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => route === "pusat-coin" ? navigateTo("admin", "dashboard") : navigateTo("pusat-coin"),
							className: "inline-flex min-h-[38px] items-center justify-center rounded-xl bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0",
							children: route === "pusat-coin" ? "Dashboard" : "Pusat Coin"
						}), !desktopSidebarOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleLogout,
							title: "Keluar Sesi",
							"aria-label": "Keluar Sesi",
							className: "hidden lg:inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-red-200 bg-white text-red-700 transition-colors hover:bg-red-50",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" })
						})] })]
					})]
				}), adminSession && (route === "client" || route === "pusat-coin") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientPromoBanner, { onSelectPromoPackage: (pkg) => {
					setHighlightedPkgId(pkg.id);
					setPromoClickSeq((n) => n + 1);
					navigateTo("pusat-coin");
				} })]
			}),
			!isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "border-b border-red-200 bg-red-600 px-4 py-2.5 text-center text-xs font-semibold text-white",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-4 w-4" }), "Koneksi internet terputus. Aplikasi tetap aman; sambungkan jaringan lalu muat ulang."]
				})
			}),
			isOnline && adminSession && dbDisconnectNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-950",
				children: dbDisconnectNotice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1",
				children: [
					adminSession && desktopSidebarOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						"aria-label": "Sidebar Navigasi",
						className: "hidden lg:block w-64 shrink-0 border-r border-slate-200 bg-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto",
							children: sidebarContent
						})
					}),
					adminSession && mobileDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fixed inset-0 z-50 flex lg:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fixed inset-0 bg-slate-900/40 backdrop-blur-xs",
							onClick: () => setMobileDrawerOpen(false)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex h-14 items-center justify-between border-b border-slate-200 px-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-display text-sm font-extrabold text-blue-700",
									children: [
										"Mahika ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-red-600",
											children: "Tech"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-semibold text-slate-500",
											children: "(Server Koin)"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMobileDrawerOpen(false),
									"aria-label": "Tutup sidebar",
									className: "flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex-1 overflow-y-auto",
								children: sidebarContent
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: "flex-1 min-w-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto max-w-7xl px-4 py-6 sm:px-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
								mode: "wait",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									initial: {
										opacity: 0,
										y: 6
									},
									animate: {
										opacity: 1,
										y: 0
									},
									exit: {
										opacity: 0,
										y: -4
									},
									transition: {
										duration: .16,
										ease: [
											.16,
											1,
											.3,
											1
										]
									},
									children: !adminSession ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminLoginView, { onLoginSuccess: (s) => {
										if (!s || typeof s.token !== "string" || s.token.length < 16) return;
										try {
											localStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(s));
											recordAdminSessionTarget();
										} catch {}
										setDbDisconnectNotice(null);
										setAdminSession(s);
										setRoute("admin");
										setAdminTab("dashboard");
									} }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
										fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex min-h-[240px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-xs font-medium text-slate-500",
											children: "Memuat modul aplikasi..."
										}),
										children: [
											route === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminServerConsole, {
												session: adminSession,
												initialTab: adminTab,
												onTabChange: (t) => {
													setAdminTab(t);
													try {
														localStorage.setItem(ACTIVE_ADMIN_TAB_STORAGE_KEY, t);
													} catch {}
												},
												onPendingCountChange: setPendingOrderCount,
												onSessionExpired: handleLogout
											}),
											route === "client" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientDashboardView, {
												activeWa,
												activeEmail,
												onChangeActiveWa: handleChangeActiveWa,
												onChangeActiveEmail: handleChangeActiveEmail,
												onGoToPusatCoin: () => navigateTo("pusat-coin")
											}),
											route === "pusat-coin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PusatCoinView, {
												activeWa,
												activeEmail,
												onChangeActiveWa: handleChangeActiveWa,
												onChangeActiveEmail: handleChangeActiveEmail,
												onBackToDashboard: () => navigateTo("client"),
												highlightedPkgId,
												promoClickSeq
											}),
											route === "docs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentationView, {})
										]
									})
								}, !adminSession ? "admin-login" : route === "admin" ? `admin-${adminTab}` : route)
							})
						})
					})
				]
			})
		]
	}) });
}
// src/main.tsx
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
export { CircleCheck as A, QrCode as C, ExternalLink as D, Infinity$1 as E, BookOpen as M, ArrowRight as N, Copy as O, RefreshCw as S, Lock as T, X as _, formatWhatsAppDisplay as a, Smartphone as b, consumeClientCoins as c, getClientLogs as d, getClientStatus as f, AnimatePresence as g, subscribeClientCloudSync as h, formatJakartaDateTime as i, Check as j, Coins as k, createClientOrder as l, readClientCloudSnapshot as m, buildWhatsAppLink as n, normalizeWhatsApp as o, normalizeClientEmail as p, formatIDR as r, openExternalWhatsApp as s, computePackagePricing as t, fetchActivePackages as u, TriangleAlert as v, MessageCircle as w, ShoppingBag as x, Sparkles as y };
