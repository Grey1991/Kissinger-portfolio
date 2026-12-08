import Image from "next/image";

export function StudioAbout() {
  return (
    <>
    <section className="about wrapper" id="about" aria-labelledby="about-title">
      <div className="about-art"><Image unoptimized src="/studio/cat-strip.webp" width="1458" height="262" alt="My five cats, drawn in crayon" loading="lazy" /><p>My five studio companions.</p></div>
      <div className="about-copy"><h2 id="about-title">A little about me</h2><p>I’m Kissinger, a Sydney-based product designer. I’ve designed tools for fund managers, club administrators and people building their own sports courts.</p><p>I like the part of design where a small decision changes someone’s day. A status message, for instance, can tell a member why their details still look the same after they’ve submitted a change.</p><div className="about-links"><a href="/cv/KissingerHu-Resume.pdf" target="_blank" rel="noopener">Read my résumé</a><a href="https://www.linkedin.com/in/kissingerhu" target="_blank" rel="noopener">LinkedIn</a></div></div>
    </section>

  <footer className="wrapper" id="contact"><a href="mailto:huweina98@gmail.com">huweina98@gmail.com</a><a href="#top">Back to top</a></footer>
    </>
  );
}
