import Image from "next/image";
import { RESUME_DOCUMENT } from "@/app/data/resume-document";

export function StudioAbout() {
  return (
    <>
    <section className="about wrapper" id="about" aria-labelledby="about-title">
      <div className="about-art">
        <Image
          unoptimized
          src="/studio/cat-tree-reference-cap.webp"
          width={1000}
          height={800}
          alt="Five cats on a cat tree. One naps, one grooms a paw, one bats a toy, one peeks out of a cubby, and a tabby stretches against the scratching post."
          loading="lazy"
        />
        <p>My five studio companions.</p>
      </div>
      <div className="about-copy">
        <h2 id="about-title">A little about me</h2>
        <p>Hi, I’m Kissinger. I live in Sydney, I design things, and yes, all five cats on this page are mine.</p>
        <p>I like figuring out what people are trying to do and making it a little easier for them.</p>
        <div className="about-links"><a href={RESUME_DOCUMENT.href} target="_blank" rel="noopener">Read my résumé</a><a href="https://www.linkedin.com/in/kissingerhu" target="_blank" rel="noopener">LinkedIn</a></div>
      </div>
    </section>

    <footer className="wrapper" id="contact">
      <a href="mailto:huweina98@gmail.com">huweina98@gmail.com</a>
      <a href="/privacy">Privacy</a>
      <a href="#top">Back to top</a>
    </footer>
    </>
  );
}
