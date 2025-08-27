(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function FileInputComponent(param) {
    let { setFileDetails } = param;
    _s();
    // setting file url
    function readFileFunc(file) {
        const fileReader = new FileReader();
        fileReader.addEventListener("load", (e)=>{
            const fileUrl = e.target.result;
            setFileDetails({
                name: file.name,
                url: fileUrl
            });
        });
        fileReader.readAsDataURL(file);
    }
    // setting event listeners
    function eventHolders() {
        const fileInputComponent = document.querySelector(".file-input-component");
        const fileAddBtn = document.querySelector(".file-add-btn");
        const fileInput = document.querySelector("#file-input");
        // event for fileAddBtn
        fileAddBtn.addEventListener("click", (e)=>{
            fileInput.click();
        });
        // event for fileInput
        fileInput.addEventListener("change", (e)=>{
            const file = e.target.files[0];
            readFileFunc(file);
        });
        // events for fileInputComponent
        fileInputComponent.addEventListener("dragover", (e)=>{
            e.preventDefault();
            e.target.classList.add("active");
        });
        fileInputComponent.addEventListener("dragend", (e)=>{
            e.preventDefault();
            e.target.classList.remove("active");
        });
        fileInputComponent.addEventListener("drop", (e)=>{
            e.preventDefault();
            e.target.classList.remove("active");
            const file = e.dataTransfer.files[0];
            readFileFunc(file);
        });
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FileInputComponent.useEffect": ()=>{
            eventHolders();
        }
    }["FileInputComponent.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "file-input-component",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                children: "Drop file here"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 59,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 60,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "or"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 61,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "file-add-btn",
                type: "button",
                children: "Browse"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 62,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                accept: "application/pdf",
                type: "file",
                name: "file-input",
                hidden: true,
                id: "file-input"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 63,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
        lineNumber: 58,
        columnNumber: 9
    }, this);
}
_s(FileInputComponent, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = FileInputComponent;
const __TURBOPACK__default__export__ = FileInputComponent;
var _c;
__turbopack_context__.k.register(_c, "FileInputComponent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Projects/pdf-reader/src/app/PageComponent.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/react-pdf/dist/Page.js [app-client] (ecmascript) <export default as Page>");
;
;
;
function PageComponent(param) {
    let { pageNumber, loadSuccessHandler, allPages = false } = param;
    const pageWidth = window.innerWidth;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__["Page"], {
        className: "each-page",
        pageNumber: pageNumber,
        renderAnnotationLayer: false,
        onLoadSuccess: allPages ? loadSuccessHandler : ()=>{},
        renderTextLayer: false,
        width: pageWidth
    }, pageNumber, false, {
        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/PageComponent.jsx",
        lineNumber: 7,
        columnNumber: 9
    }, this);
}
_c = PageComponent;
const __TURBOPACK__default__export__ = PageComponent;
var _c;
__turbopack_context__.k.register(_c, "PageComponent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

const e = new Error("Could not parse module '[project]/Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx'\n\nExpected ';', '}' or <eof>");
e.code = 'MODULE_UNPARSABLE';
throw e;
}),
"[project]/Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=Desktop_Projects_pdf-reader_src_app_ea8c486c._.js.map