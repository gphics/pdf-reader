import { Page } from "react-pdf";

function PageComponent({ pageNumber, loadSuccessHandler, allPages = false }) {
    const pageWidth = window.innerWidth
    return (
        <Page
            className="each-page"
            loading="loading ..."
            key={pageNumber}
            pageNumber={pageNumber}
            renderAnnotationLayer={false}
            onLoadSuccess={allPages ? loadSuccessHandler : () => { }}
            renderTextLayer={false}
            width={pageWidth}
        />
    )
}

export default PageComponent