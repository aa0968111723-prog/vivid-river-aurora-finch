import "../_runtime.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { b as cn } from "./router-BMtA72rb.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function Input({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: cn("flex h-11 w-full rounded-md border border-line bg-raised px-3 text-sm text-ink placeholder:text-mist/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf/40", className),
		...props
	});
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-32 w-full rounded-md border border-line bg-raised px-3 py-2 text-sm text-ink placeholder:text-mist/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf/40", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("text-sm font-medium text-ink", className),
		...props
	});
}
//#endregion
export { Label as n, Textarea as r, Input as t };
