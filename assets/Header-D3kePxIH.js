import { r as importShared } from "./_virtual___federation_fn_import-B9kJKQ3t.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-yOUz33.js";
//#region src/components/Header.jsx
var import_jsx_runtime = require_jsx_runtime();
await importShared("react");
var Header = ({ title = "Micro-Frontend App" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		style: {
			backgroundColor: "#282c34",
			padding: "20px",
			color: "white",
			display: "flex",
			alignItems: "center",
			justifyContent: "space-between",
			boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			style: {
				margin: 0,
				fontSize: "24px"
			},
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			style: {
				listStyleType: "none",
				margin: 0,
				padding: 0,
				display: "flex",
				gap: "20px"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#",
					style: {
						color: "#61dafb",
						textDecoration: "none"
					},
					children: "Home1"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#",
					style: {
						color: "white",
						textDecoration: "none"
					},
					children: "About"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#",
					style: {
						color: "white",
						textDecoration: "none"
					},
					children: "Contact"
				}) })
			]
		}) })]
	});
};
//#endregion
export { Header as t };
