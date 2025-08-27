"use client"
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import FileInputComponent from "./FileInputComponent";
import PageComponent from "./PageComponent";
import MultiplePagesComponent from "./MultiplePageComponents";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function PdfDisplayComponent() {
  const [fileDeatils, setFileDetails] = useState(null)
  const [numPages, setNumPages] = useState(0)
  const [currentPageNumber, setCurrentPageNumber] = useState(1)
  // single || multiple
  const [displayType, setDisplayType] = useState("single")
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
          {/* <h3 className="pdf-title"> {fileDeatils?.name} </h3> */}
          {/* setting display type */}
          <section className="display-type">
            <select onChange={(e) => setDisplayType(e.target.value)} value={displayType} name="display-type" id="display-type">
              <option value="single">Single</option>
              <option value="multiple">Multiple</option>
            </select>
          </section>

          {/* page number control */}
          {displayType === "single" ?
            <div className="btn-holder">
              <button onClick={prevHandler} type="button">Previous</button>
              <p>
                <input onChange={pageInputHandler} value={currentPageNumber} type="number" />
                <span> of {numPages}</span>
              </p>
              <button onClick={nextHandler} type="button">Next</button>
            </div>
            : <></>}
        </section>
      }

      {/* Displaying the document */}
      {fileDeatils &&
        <section className="pdf-display">
          <Document file={fileDeatils.url} renderMode="canvas" onLoadSuccess={documentSetter}>

            {displayType === "single" ?
              <PageComponent pageNumber={currentPageNumber} />
              : <MultiplePagesComponent pageNumber={numPages} />}
          </Document>
        </section>
      }
    </div>
  )
}



export default PdfDisplayComponent

