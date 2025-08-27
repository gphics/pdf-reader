"use client"
import { useState } from "react";
import { Document, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import FileInputComponent from "./FileInputComponent";
import PageComponent from "./PageComponent";
import 'react-pdf/dist/Page/AnnotationLayer.css';
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();
// import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
function PdfDisplayComponent() {
  const [fileDeatils, setFileDetails] = useState(null)
  const [numPages, setNumPages] = useState(0)
  const [currentPageNumber, setCurrentPageNumber] = useState(1)
  function documentSetter({ numPages }) {
    setNumPages(numPages)
  }

  function pageInputHandler(e) {
    let currentValue = +e.target.value
    if (currentValue >= numPages) {
      currentValue = numPages
    } else if (currentValue < 1) {
      currentValue = 1
    }
    setCurrentPageNumber(currentValue)
  }

  const prevHandler = () => {
    setCurrentPageNumber(prev => prev !== 1 ? prev - 1 : 1)
  }
  const nextHandler = () => {
    setCurrentPageNumber(prev => prev < numPages ? prev + 1 : numPages)
  }
  return (
    <div className="pdf-display-component">
      {/* file input */}
      {!fileDeatils &&
        <FileInputComponent setFileDetails={setFileDetails} />
      }


      {/* pdf page control */}
      {fileDeatils &&
        <section className="pdf-controls">
          {/* page number control */}

          <div className="btn-holder">
            <button onClick={prevHandler} type="button">Previous</button>
            <p>
              <input onChange={pageInputHandler} value={currentPageNumber} type="number" />
              <span> of {numPages}</span>
            </p>
            <button onClick={nextHandler} type="button">Next</button>
          </div>

        </section>
      }

      {/* Displaying the document */}
      {fileDeatils &&
        <section className="pdf-display">
          <Document onItemClick={(e) => {
            const { pageNumber } = e
            setCurrentPageNumber(pageNumber)
          }} file={fileDeatils.url} renderMode="canvas" onLoadSuccess={documentSetter}>


            <PageComponent pageNumber={currentPageNumber} />

          </Document>
        </section>
      }
    </div>
  )
}



export default PdfDisplayComponent

