module.exports = [
"[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function FileInputComponent({ setFileUrl }) {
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
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        eventHolders();
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "file-input-component",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                children: "Drop file here"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 53,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 54,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "or"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 55,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "file-add-btn",
                type: "button",
                children: "Browse"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx",
                lineNumber: 56,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
const __TURBOPACK__default__export__ = FileInputComponent;
}),
"[project]/Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/pdfjs-dist/build/pdf.mjs [app-ssr] (ecmascript) <export * as pdfjs>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$FileInputComponent$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/src/app/FileInputComponent.jsx [app-ssr] (ecmascript)");
const __TURBOPACK__import$2e$meta__ = {
    get url () {
        return `file://${__turbopack_context__.P("Desktop/Projects/pdf-reader/src/app/PdfDisplayComponent.jsx")}`;
    }
};
"use client";
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__["pdfjs"].GlobalWorkerOptions.workerSrc = new __turbopack_context__.U(__turbopack_context__.r("[project]/Desktop/Projects/pdf-reader/node_modules/pdfjs-dist/build/pdf.worker.min.mjs (static in ecmascript)")).toString();
function PdfDisplayComponent() {
    const [fileUrl, setFileUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$FileInputComponent$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
const __TURBOPACK__default__export__ = PdfDisplayComponent;
}),
];

//# sourceMappingURL=Desktop_Projects_pdf-reader_src_app_f05ba9ce._.js.map