const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DosOkFkx.js","assets/IU03mCrw.js","assets/3Q8brNDD.js","assets/C0tnw9Uv.js","assets/BOYm3gLI.js","assets/HzhJjcRS.js","assets/C-nO3EKH.js","assets/fYLDUFlG.js","assets/DBk37Wdq.js","assets/Ecri1p8k.js","assets/D_gh1DY8.js","assets/KNeGZt33.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./IU03mCrw.js";
import { n as require_client, r as require_react, t as require_jsx_runtime } from "./C-nO3EKH.js";
import { a as PresenceContext, c as LayoutGroupContext, i as isHTMLElement, n as usePresence, o as useIsomorphicLayoutEffect, r as MotionConfigContext, s as useConstant, t as motion } from "./HzhJjcRS.js";
import { t as createClient } from "./Dv40MIY4.js";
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
// node_modules/lucide-react/dist/esm/shared/src/utils.js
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
var import_react = /* @__PURE__ */ __toESM(require_react());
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
// node_modules/framer-motion/dist/es/utils/use-composed-ref.mjs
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
// src/lib/supabaseClient.ts
var import_client = require_client();
var supabaseUrl = "https://sougwmixswttcmhmpkru.supabase.co".trim();
var supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNvdWd3bWl4c3d0dGNtaG1wa3J1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MzE3NDQsImV4cCI6MjExMjIwNzc0NH0.VeNCIUmeKbXPFnsxAKqpMKjagnJKqlrkhDMKgnhQ1yM".trim();
"CS-WEB-APK-2026-SIG".trim();
var isSupabaseConfigured = Boolean(supabaseUrl.startsWith("https://") && true);
var supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey, { auth: {
	persistSession: false,
	autoRefreshToken: false
} }) : null;
// src/lib/api.ts
var PACKAGES_CACHE_KEY = "cs_packages_cache_v2";
var PACKAGES_CACHE_TTL_MS = 3e5;
var DASHBOARD_CACHE_KEY = "cs_dashboard_cache_v2";
var DASHBOARD_CACHE_TTL_MS = 12e4;
var CLIENT_CLOUD_SNAPSHOT_KEY = "cs_client_cloud_snapshot_v1";
var CLIENT_SYNC_TICK_KEY = "cs_client_sync_tick_v1";
var CLIENT_SYNC_EVENT = "mahika:cloud-config-updated";
var CLIENT_SYNC_CHANNEL = "mahika_client_cloud_sync";
var SUPABASE_REALTIME_SYNC_CHANNEL = "mahika-client-sync";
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
	if (!isSupabaseConfigured || !supabase) return null;
	if (sharedRealtimeChannel) return sharedRealtimeChannel;
	try {
		const ch = supabase.channel(SUPABASE_REALTIME_SYNC_CHANNEL, { config: { broadcast: { self: false } } }).on("broadcast", { event: "sync" }, (msg) => {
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
	if (isSupabaseConfigured && supabase) ensureRealtimeSyncChannel();
	else if (typeof EventSource !== "undefined") try {
		sharedEventSource = new EventSource("/api/events/client-sync");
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
async function callRpc(fnName, params = {}, adminToken) {
	if (isSupabaseConfigured && supabase) {
		const rpcParams = adminToken ? {
			...params,
			p_admin_token: adminToken
		} : params;
		const { data, error } = await supabase.rpc(fnName, rpcParams);
		if (error) throw new Error(error.message || "Gagal berkomunikasi dengan server Supabase.");
		return data;
	}
	const headers = { "Content-Type": "application/json" };
	if (adminToken) headers["Authorization"] = `Bearer ${adminToken}`;
	let response;
	try {
		response = await fetch(`/api/rpc/${encodeURIComponent(fnName)}`, {
			method: "POST",
			headers,
			body: JSON.stringify(params)
		});
	} catch {
		throw new Error("OFFLINE_NETWORK: Koneksi ke server terputus. Periksa jaringan internet Anda.");
	}
	const payload = await response.json().catch(() => ({}));
	if (!response.ok) throw new Error(payload?.error || `Permintaan gagal (${response.status})`);
	return payload;
}
async function fetchActivePackages(forceRefresh = false) {
	if (!forceRefresh) {
		const cached = readLocalCache(PACKAGES_CACHE_KEY);
		if (cached && cached.length > 0) return cached;
	}
	let pkgs;
	if (isSupabaseConfigured && supabase) {
		const { data, error } = await supabase.from("coin_packages").select("id, name, package_type, coin_amount, duration_months, price_idr, description, qr_code_url, is_active, sort_order").eq("is_active", true).order("sort_order", { ascending: true });
		if (error) throw new Error(error.message);
		pkgs = data || [];
	} else pkgs = await callRpc("rpc_public_get_packages");
	writeLocalCache(PACKAGES_CACHE_KEY, pkgs, PACKAGES_CACHE_TTL_MS);
	writeClientCloudSnapshot({
		packages: pkgs,
		synced_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	return pkgs;
}
async function getClientStatus(noWa, overrideSignature) {
	const res = await callRpc("rpc_client_get_status", {
		p_no_wa: noWa,
		p_app_signature: overrideSignature ?? "CS-WEB-APK-2026-SIG"
	});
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
async function consumeClientCoins(noWa, actionType, refCode = "", overrideSignature) {
	return callRpc("rpc_client_consume_coins", {
		p_no_wa: noWa,
		p_action_type: actionType,
		p_ref_code: refCode,
		p_app_signature: overrideSignature ?? "CS-WEB-APK-2026-SIG"
	});
}
async function createClientOrder(noWa, packageId, overrideSignature) {
	return callRpc("rpc_client_create_order", {
		p_no_wa: noWa,
		p_package_id: packageId,
		p_app_signature: overrideSignature ?? "CS-WEB-APK-2026-SIG"
	});
}
async function getClientLogs(noWa, limit = 20, offset = 0, overrideSignature) {
	return callRpc("rpc_client_get_logs", {
		p_no_wa: noWa,
		p_limit: limit,
		p_offset: offset,
		p_app_signature: overrideSignature ?? "CS-WEB-APK-2026-SIG"
	});
}
async function adminLogin(username, password) {
	return callRpc("rpc_admin_login", {
		p_username: username,
		p_password: password
	});
}
async function adminGetOverview(token) {
	return callRpc("rpc_admin_get_overview", {}, token);
}
function getJakartaYmdParts(date = /* @__PURE__ */ new Date()) {
	const formatted = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Jakarta",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(date);
	return {
		ymd: formatted,
		ym: formatted.slice(0, 7)
	};
}
function buildOrderChartBuckets(orders) {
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
	const todayUtcDate = new Date(Date.UTC(ty, tm - 1, td));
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
		const matching = orders.filter((o) => {
			const ordYmd = getJakartaYmdParts(new Date(o.created_at)).ymd;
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
		const mDate = new Date(Date.UTC(ty, tm - 1 - i, 1));
		const mKey = `${mDate.getUTCFullYear()}-${String(mDate.getUTCMonth() + 1).padStart(2, "0")}`;
		const matching = orders.filter((o) => getJakartaYmdParts(new Date(o.created_at)).ym === mKey);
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
async function buildDashboardFromLegacyRpcs(token) {
	const [custRes, ordRes] = await Promise.all([adminGetCustomers(token, "", "ALL", 30, 0), adminGetOrders(token, "ALL", 50, 0)]);
	const allClients = custRes.customers;
	const custStats = custRes.stats;
	const allOrders = ordRes.orders;
	const pendingCount = ordRes.pending_count;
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
	return msg.includes("schema cache") || msg.includes("Could not find the function") || msg.includes("PGRST202") || msg.includes("42883") || msg.includes("RPC tidak dikenal");
}
async function adminGetDashboard(token, forceRefresh = false) {
	if (!forceRefresh) {
		const cached = readDashboardCache();
		if (cached) return cached;
	}
	let result;
	try {
		result = await callRpc("rpc_admin_get_dashboard", { p_include_lists: false }, token);
	} catch (err) {
		if ((err instanceof Error ? err.message : "").includes("UNAUTHORIZED_ADMIN_SESSION")) throw err;
		if (isMissingRpcError(err)) try {
			result = await callRpc("rpc_admin_get_dashboard", {}, token);
		} catch (err2) {
			if ((err2 instanceof Error ? err2.message : "").includes("UNAUTHORIZED_ADMIN_SESSION")) throw err2;
			result = await buildDashboardFromLegacyRpcs(token);
		}
		else result = await buildDashboardFromLegacyRpcs(token);
	}
	writeDashboardCache(result);
	return result;
}
async function adminGetDashboardMetricItems(token, metric, preloadedClients = [], preloadedOrders = []) {
	if (metric === "pending_orders" || metric === "approved_orders") {
		if (preloadedOrders.length > 0) return {
			clients: [],
			orders: preloadedOrders
		};
		return {
			clients: [],
			orders: (await adminGetOrders(token, metric === "pending_orders" ? "PENDING" : "APPROVED", 30, 0)).orders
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
	return {
		clients: (await adminGetCustomers(token, "", filter, 30, 0)).customers,
		orders: []
	};
}
async function adminGetOrders(token, status = "ALL", limit = 20, offset = 0) {
	return callRpc("rpc_admin_get_orders", {
		p_status: status,
		p_limit: limit,
		p_offset: offset
	}, token);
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
	const res = await callRpc("rpc_admin_update_settings", {
		p_server_code: settings.server_code || "SRV-CSH-2026-MAIN",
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
	}, token);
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
	const res = await callRpc("rpc_admin_manage_package", {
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
	}, token);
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
async function adminGetCustomers(token, search = "", filter = "ALL", limit = 20, offset = 0) {
	return callRpc("rpc_admin_get_customers", {
		p_search: search,
		p_filter: filter,
		p_limit: limit,
		p_offset: offset
	}, token);
}
async function adminUpsertCustomer(token, noWa, customerName, customerNotes) {
	invalidateDashboardCache();
	return callRpc("rpc_admin_upsert_customer", {
		p_no_wa: noWa,
		p_customer_name: customerName,
		p_customer_notes: customerNotes
	}, token);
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
	return callRpc("rpc_admin_get_customer_detail", { p_no_wa: noWa }, token);
}
async function compressQrImageToDataUrl(file) {
	if (!file.type.startsWith("image/")) throw new Error("File harus berupa gambar (PNG, JPG, atau WebP).");
	const bitmap = await createImageBitmap(file);
	const maxDim = 640;
	let width = bitmap.width;
	let height = bitmap.height;
	if (width > maxDim || height > maxDim) {
		const ratio = Math.min(maxDim / width, maxDim / height);
		width = Math.round(width * ratio);
		height = Math.round(height * ratio);
	}
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Gagal memproses kanvas gambar.");
	ctx.fillStyle = "#ffffff";
	ctx.fillRect(0, 0, width, height);
	ctx.drawImage(bitmap, 0, 0, width, height);
	bitmap.close();
	for (const q of [
		.85,
		.72,
		.58,
		.45
	]) {
		const dataUrl = canvas.toDataURL("image/webp", q);
		const approxBytes = Math.ceil(dataUrl.length * 3 / 4);
		if (approxBytes <= 307200) return {
			dataUrl,
			sizeKb: Math.round(approxBytes / 1024)
		};
	}
	const fallbackJpeg = canvas.toDataURL("image/jpeg", .45);
	const fallbackBytes = Math.ceil(fallbackJpeg.length * 3 / 4);
	if (fallbackBytes > 307200) throw new Error("Ukuran gambar QR melebihi batas maksimal 300 KB setelah kompresi.");
	return {
		dataUrl: fallbackJpeg,
		sizeKb: Math.round(fallbackBytes / 1024)
	};
}
// src/components/AdminLoginView.tsx
var AdminLoginView = ({ onLoginSuccess }) => {
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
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
						className: "mb-6 flex items-center gap-3",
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
// src/components/ErrorBoundary.tsx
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => window.location.reload(),
						className: "mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" }), "Muat Ulang Aplikasi"]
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
		const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
		setIsInstalled(isStandalone);
		const ua = window.navigator.userAgent.toLowerCase();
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
// \0vite/preload-helper.js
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
// src/App.tsx
var AdminServerConsole = (0, import_react.lazy)(() => __vitePreload(() => import("./DosOkFkx.js").then((m) => ({ default: m.AdminServerConsole })), __vite__mapDeps([0,1,2,3,4,5,6,7])));
var ClientDashboardView = (0, import_react.lazy)(() => __vitePreload(() => import("./DBk37Wdq.js").then((m) => ({ default: m.ClientDashboardView })), __vite__mapDeps([8,1,2,3,6,9,5])));
var PusatCoinView = (0, import_react.lazy)(() => __vitePreload(() => import("./D_gh1DY8.js").then((m) => ({ default: m.PusatCoinView })), __vite__mapDeps([10,1,7,3,4,6,9,5])));
var DocumentationView = (0, import_react.lazy)(() => __vitePreload(() => import("./KNeGZt33.js").then((m) => ({ default: m.DocumentationView })), __vite__mapDeps([11,1,7,6])));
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
	const [pendingOrderCount, setPendingOrderCount] = (0, import_react.useState)(0);
	const [activeWa, setActiveWa] = (0, import_react.useState)("");
	const [desktopSidebarOpen, setDesktopSidebarOpen] = (0, import_react.useState)(true);
	const [mobileDrawerOpen, setMobileDrawerOpen] = (0, import_react.useState)(false);
	const [isOnline, setIsOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	(0, import_react.useEffect)(() => {
		clearLegacyClientWaStorage();
		const goOnline = () => setIsOnline(true);
		const goOffline = () => setIsOnline(false);
		window.addEventListener("online", goOnline);
		window.addEventListener("offline", goOffline);
		return () => {
			window.removeEventListener("online", goOnline);
			window.removeEventListener("offline", goOffline);
		};
	}, []);
	const handleChangeActiveWa = (normalizedWa) => {
		setActiveWa(normalizedWa);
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
		try {
			localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
			sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
			localStorage.removeItem(ACTIVE_ROUTE_STORAGE_KEY);
			localStorage.removeItem(ACTIVE_ADMIN_TAB_STORAGE_KEY);
		} catch {}
		setAdminSession(null);
		setPendingOrderCount(0);
		setRoute("admin");
		setAdminTab("dashboard");
		setMobileDrawerOpen(false);
	};
	const currentBreadcrumb = (() => {
		if (!adminSession) return "Portal Admin Server";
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
									navigateTo("admin", "dashboard");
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
				})
			}),
			!isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "border-b border-red-200 bg-red-600 px-4 py-2.5 text-center text-xs font-semibold text-white",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-4 w-4" }), "Koneksi internet terputus. Aplikasi tetap aman; sambungkan jaringan lalu tekan Segarkan."]
				})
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
										try {
											localStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(s));
										} catch {}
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
												onChangeActiveWa: handleChangeActiveWa,
												onGoToPusatCoin: () => navigateTo("pusat-coin")
											}),
											route === "pusat-coin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PusatCoinView, {
												activeWa,
												onChangeActiveWa: handleChangeActiveWa,
												onBackToDashboard: () => navigateTo("client")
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
export { X as A, BellRing as B, fetchActivePackages as C, subscribeClientCloudSync as D, readClientCloudSnapshot as E, RefreshCw as F, Lock as I, Link2 as L, Smartphone as M, ShoppingBag as N, isSupabaseConfigured as O, ShieldCheck as P, Download as R, createClientOrder as S, getClientStatus as T, createLucideIcon as V, adminToggleKillSwitch as _, adminExpireStaleOrders as a, compressQrImageToDataUrl as b, adminGetDashboard as c, adminGetOverview as d, adminManagePackage as f, adminToggleClientBlock as g, adminSetCustomerUnlimited as h, adminDeleteCustomer as i, Users as j, AnimatePresence as k, adminGetDashboardMetricItems as l, adminSetClientAccess as m, adminApproveOrder as n, adminGetCustomerDetail as o, adminRejectOrder as p, adminChangeCredentials as r, adminGetCustomers as s, adminAdjustCustomerCoins as t, adminGetOrders as u, adminUpdateSettings as v, getClientLogs as w, consumeClientCoins as x, adminUpsertCustomer as y, BookOpen as z };
