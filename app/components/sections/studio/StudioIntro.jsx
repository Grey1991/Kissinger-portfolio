import Image from "next/image";

export function StudioIntro() {
  return (
    <>
    <section className="hero" aria-labelledby="intro">
      <div className="stage">
        <div className="hero-copy">
          <p className="role">Senior Product Designer <span aria-hidden="true">/</span> Sydney</p>
          <h1 id="intro">Hi, I’m<br /><em>Kissinger Hu.</em></h1>
          <p className="intro-note">I design tools for complex work, from tracking a trade to turning a court layout into a quote.</p>
          <a className="scroll-link" href="#work">Explore selected work</a>
        </div>
        <div className="studio-scene">
          <Image unoptimized className="portrait" src="/studio/kissinger-crayon.webp" width="704" height="880" alt="Cartoon of Kissinger resting her cheek in her hand and glancing toward the fish toy" fetchPriority="high" />
          <Image unoptimized className="fish-wand" src="/studio/little-fish-wand.webp" width="480" height="360" alt="A round, blue-striped cartoon fish with a surprised face dangling from a bamboo cat wand" />
          <div className="studio-cats" role="group" aria-label="My five cats">
            <Image unoptimized className="studio-cat tabby-cap" src="/studio/cat-1.webp" width="263" height="252" alt="White cat with a grey tabby cap and amber eyes" />
            <Image unoptimized className="studio-cat cream" src="/studio/cat-2.webp" width="320" height="266" alt="Fluffy cream cat with a darker face and ears" />
            <Image unoptimized className="studio-cat tuxedo" src="/studio/cat-3.webp" width="320" height="252" alt="Black-and-white cat stretching towards a pompom" />
            <Image unoptimized className="studio-cat upside-down" src="/studio/cat-4.webp" width="377" height="233" alt="Fluffy white cat lying upside down" />
            <Image unoptimized className="studio-cat reaching" src="/studio/cat-5.webp" width="341" height="241" alt="Striped tabby reaching a paw towards the fish" />
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
