import { Page } from "react-pdf";

function PageComponent({ pageNumber, loadSuccessHandler, allPages = false }) {
    const pageWidth = window.innerWidth
    return (
        <Page
            className="each-page"
            loading="loading ..."
            // onClick={(e) => console.log(e.target)}
            key={pageNumber}
            pageNumber={pageNumber}
            renderAnnotationLayer={true}
            onLoadSuccess={allPages ? loadSuccessHandler : () => { }}
            renderTextLayer={true}
            width={pageWidth}
        />
    )
}

export default PageComponent