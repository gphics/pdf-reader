"use client";
import dynamic from "next/dynamic";

const PdfViewer = dynamic(() => import("./components/PdfDisplayComponent"), {
  ssr: false,
  // loading: () => <p>Loading pdf </p>,
});

export default function MainPage() {
  return (
    <main>
      <PdfViewer />
    </main>
  );
}

// https://www.nutrient.io/blog/how-to-build-a-reactjs-pdf-viewer-with-react-pdf/
