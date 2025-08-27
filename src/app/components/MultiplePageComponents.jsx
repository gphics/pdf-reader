import PageComponent from "./PageComponent"


export default function MultiplePagesComponent({ pageNumber }) {

    const pageArr = [...new Array(pageNumber).keys()]
    pageArr.splice(0, 1)
    return <>
        {pageArr.map(num => {
            return <div key={num} className={`page-holder ph${num}`}>
                <PageComponent pageNumber={num} />
                <h5 className="page-num-footer"> page {num} </h5>
                <hr />
            </div>
        })}
    </>
}