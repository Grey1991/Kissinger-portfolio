import Image from "next/image";
import { Download } from "lucide-react";
import { RESUME_DOCUMENT } from "@/app/data/resume-document";

export function StudioHeader() {
  return (
    <>
  <a className="skip" href="#work">Skip to selected work</a>
  <header className="topbar" id="top">
    <a className="wordmark" href="#top" aria-label="Kissinger Hu, home"><Image unoptimized src="/studio/kh-cat-mark.svg" width="36" height="36" alt="" />Kissinger Hu</a>
    <nav aria-label="Main navigation">
      <a className="plain" href="#work">Work</a>
      <a className="plain" href="#skills">How I work</a>
      <a className="plain" href="#about">About</a>
      <a className="pill cv-link" href={RESUME_DOCUMENT.href} download={RESUME_DOCUMENT.filename} aria-label="Download résumé (PDF)">
        Résumé <Download size={15} aria-hidden="true" />
      </a>
      <a className="pill dark" href="mailto:huweina98@gmail.com">Let’s talk</a>
    </nav>
  </header>
    </>
  );
}
