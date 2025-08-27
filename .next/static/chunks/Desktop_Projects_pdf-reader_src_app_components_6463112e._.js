(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/Projects/pdf-reader/src/app/components/FileInputComponent.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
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
            // validating file type
            const { type: fileType } = file;
            if (fileType !== "application/pdf") {
                alert("".concat(fileType, " format not accepted"));
                return;
            }
            readFileFunc(file);
        });
        // events for fileInputComponent
        fileInputComponent.addEventListener("dragover", (e)=>{
            e.preventDefault();
            e.target.classList.add("active");
        });
        // fileInputComponent.addEventListener("dragleave", e => {
        //     e.preventDefault()
        //     e.target.classList.remove("active")
        // })
        fileInputComponent.addEventListener("dragend", (e)=>{
            e.preventDefault();
            e.target.classList.remove("active");
        });
        fileInputComponent.addEventListener("drop", (e)=>{
            e.preventDefault();
            e.target.classList.remove("active");
            const file = e.dataTransfer.files[0];
            // validating file type
            const { type: fileType } = file;
            if (fileType !== "application/pdf") {
                alert("".concat(fileType, " format not accepted"));
                return;
            }
            readFileFunc(file);
        });
    // const h = document.querySelector("h4").addEventListener("dra")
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
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/FileInputComponent.jsx",
                lineNumber: 76,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/FileInputComponent.jsx",
                lineNumber: 77,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "or"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/FileInputComponent.jsx",
                lineNumber: 78,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "file-add-btn",
                type: "button",
                children: "Browse"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/FileInputComponent.jsx",
                lineNumber: 79,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                accept: "application/pdf",
                type: "file",
                name: "file-input",
                hidden: true,
                id: "file-input"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/FileInputComponent.jsx",
                lineNumber: 80,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/FileInputComponent.jsx",
        lineNumber: 75,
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
"[project]/Desktop/Projects/pdf-reader/src/app/components/PageComponent.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/react-pdf/dist/Page.js [app-client] (ecmascript) <export default as Page>");
;
;
function PageComponent(param) {
    let { pageNumber, loadSuccessHandler, allPages = false } = param;
    const pageWidth = window.innerWidth;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__["Page"], {
        className: "each-page",
        loading: "loading ...",
        pageNumber: pageNumber,
        renderAnnotationLayer: false,
        onLoadSuccess: allPages ? loadSuccessHandler : ()=>{},
        renderTextLayer: false,
        width: pageWidth
    }, pageNumber, false, {
        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PageComponent.jsx",
        lineNumber: 6,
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
"[project]/Desktop/Projects/pdf-reader/src/app/components/MultiplePageComponents.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MultiplePagesComponent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$components$2f$PageComponent$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/src/app/components/PageComponent.jsx [app-client] (ecmascript)");
;
;
function MultiplePagesComponent(param) {
    let { pageNumber } = param;
    const pageArr = [
        ...new Array(pageNumber).keys()
    ];
    pageArr.splice(0, 1);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: pageArr.map((num)=>{
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "page-holder ph".concat(num),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$components$2f$PageComponent$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        pageNumber: num
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/MultiplePageComponents.jsx",
                        lineNumber: 11,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                        className: "page-num-footer",
                        children: [
                            " page ",
                            num,
                            " "
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/MultiplePageComponents.jsx",
                        lineNumber: 12,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {}, void 0, false, {
                        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/MultiplePageComponents.jsx",
                        lineNumber: 13,
                        columnNumber: 17
                    }, this)
                ]
            }, num, true, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/MultiplePageComponents.jsx",
                lineNumber: 10,
                columnNumber: 20
            }, this);
        })
    }, void 0, false);
}
_c = MultiplePagesComponent;
var _c;
__turbopack_context__.k.register(_c, "MultiplePagesComponent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Document$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Document$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/react-pdf/dist/Document.js [app-client] (ecmascript) <export default as Document>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/node_modules/pdfjs-dist/build/pdf.mjs [app-client] (ecmascript) <export * as pdfjs>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$components$2f$FileInputComponent$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/src/app/components/FileInputComponent.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$components$2f$PageComponent$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/src/app/components/PageComponent.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$components$2f$MultiplePageComponents$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/src/app/components/MultiplePageComponents.jsx [app-client] (ecmascript)");
const __TURBOPACK__import$2e$meta__ = {
    get url () {
        return `file://${__turbopack_context__.P("Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx")}`;
    }
};
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__["pdfjs"].GlobalWorkerOptions.workerSrc = new __turbopack_context__.U(__turbopack_context__.r("[project]/Desktop/Projects/pdf-reader/node_modules/pdfjs-dist/build/pdf.worker.min.mjs (static in ecmascript)")).toString();
function PdfDisplayComponent() {
    _s();
    const [fileDeatils, setFileDetails] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [numPages, setNumPages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [currentPageNumber, setCurrentPageNumber] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    // single || multiple
    const [displayType, setDisplayType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("single");
    function documentSetter(param) {
        let { numPages } = param;
        setNumPages(numPages);
    }
    function pageInputHandler(e) {
        let currentValue = +e.target.value;
        if (currentValue >= numPages) {
            currentValue = numPages;
        } else if (currentValue < 1) {
            currentValue = 1;
        }
        setCurrentPageNumber(currentValue);
    }
    const prevHandler = ()=>{
        setCurrentPageNumber((prev)=>prev !== 1 ? prev - 1 : 1);
    };
    const nextHandler = ()=>{
        setCurrentPageNumber((prev)=>prev < numPages ? prev + 1 : numPages);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pdf-display-component",
        children: [
            !fileDeatils && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$components$2f$FileInputComponent$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                setFileDetails: setFileDetails
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                lineNumber: 43,
                columnNumber: 9
            }, this),
            fileDeatils && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "pdf-controls",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "display-type",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            onChange: (e)=>setDisplayType(e.target.value),
                            value: displayType,
                            name: "display-type",
                            id: "display-type",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "single",
                                    children: "Single"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                                    lineNumber: 54,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "multiple",
                                    children: "Multiple"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                                    lineNumber: 55,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                            lineNumber: 53,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                        lineNumber: 52,
                        columnNumber: 11
                    }, this),
                    displayType === "single" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "btn-holder",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: prevHandler,
                                type: "button",
                                children: "Previous"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                                lineNumber: 62,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        onChange: pageInputHandler,
                                        value: currentPageNumber,
                                        type: "number"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                                        lineNumber: 64,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            " of ",
                                            numPages
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                                        lineNumber: 65,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                                lineNumber: 63,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: nextHandler,
                                type: "button",
                                children: "Next"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                                lineNumber: 67,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                        lineNumber: 61,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {}, void 0, false)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                lineNumber: 49,
                columnNumber: 9
            }, this),
            fileDeatils && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "pdf-display",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Document$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Document$3e$__["Document"], {
                    file: fileDeatils.url,
                    renderMode: "canvas",
                    onLoadSuccess: documentSetter,
                    children: displayType === "single" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$components$2f$PageComponent$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        pageNumber: currentPageNumber
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                        lineNumber: 79,
                        columnNumber: 15
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$pdf$2d$reader$2f$src$2f$app$2f$components$2f$MultiplePageComponents$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        pageNumber: numPages
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                        lineNumber: 80,
                        columnNumber: 17
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                    lineNumber: 76,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
                lineNumber: 75,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_s(PdfDisplayComponent, "fMBaz4214A1Dz955najr2ypyVoA=");
_c = PdfDisplayComponent;
const __TURBOPACK__default__export__ = PdfDisplayComponent;
var _c;
__turbopack_context__.k.register(_c, "PdfDisplayComponent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/Projects/pdf-reader/src/app/components/PdfDisplayComponent.jsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=Desktop_Projects_pdf-reader_src_app_components_6463112e._.js.map