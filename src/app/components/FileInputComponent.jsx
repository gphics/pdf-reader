"use client"

import { useEffect } from "react"

function FileInputComponent({ setFileDetails }) {

    // setting file url
    function readFileFunc(file) {
        const fileReader = new FileReader()


        fileReader.addEventListener("load", (e) => {
            const fileUrl = e.target.result
            setFileDetails({ name: file.name, url: fileUrl })
        })

        fileReader.readAsDataURL(file)

    }

    // setting event listeners
    function eventHolders() {
        const fileInputComponent = document.querySelector(".file-input-component")
        const fileAddBtn = document.querySelector(".file-add-btn")
        const fileInput = document.querySelector("#file-input")

        // event for fileAddBtn
        fileAddBtn.addEventListener("click", e => {
            fileInput.click()
        })
        // event for fileInput
        fileInput.addEventListener("change", e => {
            const file = e.target.files[0]
            // validating file type
            const { type: fileType } = file
            if (fileType !== "application/pdf") {
                alert(`${fileType} format not accepted`)
                return;
            }
            readFileFunc(file)
        })

        // events for fileInputComponent
        fileInputComponent.addEventListener("dragover", e => {
            e.preventDefault()
            e.target.classList.add("active")
        })
        // fileInputComponent.addEventListener("dragleave", e => {
        //     e.preventDefault()
        //     e.target.classList.remove("active")
        // })
        fileInputComponent.addEventListener("dragend", e => {
            e.preventDefault()
            e.target.classList.remove("active")
        })
        fileInputComponent.addEventListener("drop", e => {
            e.preventDefault()
            e.target.classList.remove("active")
            const file = e.dataTransfer.files[0]
            // validating file type
            const { type: fileType } = file
            if (fileType !== "application/pdf") {
                alert(`${fileType} format not accepted`)
                return;
            }
            readFileFunc(file)
        })
        // const h = document.querySelector("h4").addEventListener("dra")
    }
    useEffect(() => {
        eventHolders()

    }, [])
    return (
        <div className="file-input-component">
            <h4>Drop file here</h4>
            <br />
            <span>or</span>
            <button className="file-add-btn" type="button">Browse</button>
            <input accept="application/pdf" type="file" name="file-input" hidden={true} id="file-input" />
        </div>
    )
}

export default FileInputComponent