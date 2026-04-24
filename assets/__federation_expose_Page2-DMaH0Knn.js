import { r as importShared } from "./_virtual___federation_fn_import-B9kJKQ3t.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-yOUz33.js";
//#region src/pages/Page2.jsx
var import_jsx_runtime = require_jsx_runtime();
await importShared("react");
var Page2 = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: {
			padding: "20px",
			minHeight: "80vh",
			backgroundColor: "#fdfbfb"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				style: { color: "#e74c3c" },
				children: "Micro-Frontend: Page 2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				style: {
					color: "#333",
					fontSize: "18px"
				},
				children: [
					"Đây là nội dung của một trang hoàn chỉnh khác được load từ ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "remote2" }),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					marginTop: "30px",
					display: "flex",
					gap: "20px",
					flexWrap: "wrap"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						flex: 1,
						minWidth: "250px",
						padding: "20px",
						backgroundColor: "#ffeaa7",
						borderRadius: "8px"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Thống kê bán hàng" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nội dung module Dashboard..." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						flex: 1,
						minWidth: "250px",
						padding: "20px",
						backgroundColor: "#a29bfe",
						borderRadius: "8px",
						color: "white"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Thông báo mới" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Không có tin nhắn mới nào." })]
				})]
			})
		]
	});
};
//#endregion
export { Page2 as default };
