import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import myResumePdf from "../../assets/docs/Rizwan_Abdul_Resume.pdf";
import "./Resume.css";

export default function ResumePage({ theme }) {
  return (
    <>
      <Header theme={theme} />
      <main className="resume-view">
        <h1>Rizwan Abdul · Resume</h1>
        <p>
          <a href={myResumePdf} target="_blank" rel="noopener noreferrer">Open PDF in a new tab</a>
          <a href={myResumePdf} download="Rizwan_Abdul_Resume.pdf">Download resume</a>
        </p>
        <object data={myResumePdf} type="application/pdf" aria-label="Resume preview">
          <p>Use either link above to read the PDF in your preferred viewer.</p>
        </object>
      </main>
      <Footer theme={theme} />
      <TopButton theme={theme} />
    </>
  );
}
