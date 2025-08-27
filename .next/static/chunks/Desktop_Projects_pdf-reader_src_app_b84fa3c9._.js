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
    let { setFileUrl } = param;
    _s();
    // setting file url
    function readFileFunc(file) {
        const fileReader = new FileReader();
        fileReader.addEventListener("load", (e)=>{
            const fileUrl = e.target.result;
            setFileUrl({
                fileUrl,
                fileName: file.name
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
                lineNumber: 53,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 54,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "or"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 55,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "file-add-btn",
                type: "button",
                children: "Browse"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 56,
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
                lineNumber: 57,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
        lineNumber: 52,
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
"[project]/Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/pdfjs-dist/build/pdf.mjs [app-client] (ecmascript) <export * as pdfjs>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$FileInputComponent$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx [app-client] (ecmascript)");
const __TURBOPACK__import$2e$meta__ = {
    get url () {
        return `file://${__turbopack_context__.P("Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx")}`;
    }
};
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__["pdfjs"].GlobalWorkerOptions.workerSrc = new __turbopack_context__.U(__turbopack_context__.r("[project]/Desktop/Projects/pdf-reader/node_modules/pdfjs-dist/build/pdf.worker.min.mjs (static in ecmascript)")).toString();
function PdfDisplayComponent() {
    _s();
    const [fileUrl, setFileUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$FileInputComponent$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            setFileUrl: setFileUrl
        }, void 0, false, {
            fileName: "[project]/Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx",
            lineNumber: 20,
            columnNumber: 11
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx",
        lineNumber: 19,
        columnNumber: 7
    }, this);
}
_s(PdfDisplayComponent, "n4PH4T2042Qpdsk3qo3i7O6gEgw=");
_c = PdfDisplayComponent;
const __TURBOPACK__default__export__ = PdfDisplayComponent;
var _c;
__turbopack_context__.k.register(_c, "PdfDisplayComponent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Desktop_Projects_pdf-reader_src_app_b84fa3c9._.js.map