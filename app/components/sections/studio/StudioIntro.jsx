import Image from "next/image";

function followPointer(event) {
  if (event.pointerType !== "mouse") return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  stage.style.setProperty("--dx", ((event.clientX - bounds.left) / bounds.width - 0.5) * 22 + "px");
  stage.style.setProperty("--dy", ((event.clientY - bounds.top) / bounds.height - 0.5) * 16 + "px");
}

export function StudioIntro() {
  return (
    <>
    <section className="hero" aria-labelledby="intro">
      <div className="stage" onPointerMove={followPointer} onPointerLeave={e => { e.currentTarget.style.removeProperty("--dx"); e.currentTarget.style.removeProperty("--dy"); }}>
        <div className="hero-copy">
          <p className="role">Senior Product Designer | UX/UI</p>
          <h1 id="intro">
            Hi, I’m<br />
            <em>
              <span className="signature-name">Kissinger Hu</span>
              <svg className="signature-yarn" viewBox="0 0 320 28" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M4 12 C51 5 74 14 113 12 S171 6 208 11 S255 23 272 14 C287 5 274 0 270 8 C264 21 297 20 316 11" />
              </svg>
              <span className="location" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                  <ellipse cx="5.8" cy="13.8" rx="3" ry="4.5" transform="rotate(-29 5.8 13.8)" />
                  <ellipse cx="12.3" cy="7.8" rx="3.2" ry="4.7" transform="rotate(-13 12.3 7.8)" />
                  <ellipse cx="20.6" cy="7.9" rx="3.1" ry="4.5" transform="rotate(13 20.6 7.9)" />
                  <ellipse cx="26.6" cy="14" rx="2.9" ry="4.1" transform="rotate(28 26.6 14)" />
                  <path d="M7.3 23c.6-2.6 3.3-4.1 5-7 1.8-3.1 5.2-3.5 7.3-.4 1.7 2.8 4.9 4.8 5.4 7.5.7 3.7-2.8 5.1-6 4-2.3-.8-4.1-.9-6.5 0-3 1.2-6.1-.3-5.2-4.1Z" />
                </svg>
                Sydney
              </span>
            </em>
          </h1>
          <p className="intro-note">I design tools for complex work, from tracking trades to planning sports courts.</p>
          <a className="scroll-link" href="#work">Explore my work ↓</a>
        </div>
        <div className="studio-scene">
          <span className="spark spark-one" aria-hidden="true">✧</span><span className="spark spark-two" aria-hidden="true">✦</span>
          <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
            <defs>
              {/* Limit the brown tint to the pink pencil marks behind the left cat. */}
              <filter id="cat-brown" colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
                <feColorMatrix in="SourceGraphic" x="0%" y="39%" width="34%" height="42%" values="
                  0 0 0 0 .42
                  0 0 0 0 .22
                  0 0 0 0 .09
                  3 -3 0 0 0" />
                <feComposite in2="SourceGraphic" operator="atop" />
              </filter>
              {/* Only blue-dominant strokes pick up pink, leaving the warm tabby fur intact. */}
              <filter id="cat-pink" colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
                <feColorMatrix in="SourceGraphic" values="
                  0 0 0 0 .99
                  0 0 0 0 .49
                  0 0 0 0 .62
                  -2.7 0 2.7 0 -.04" />
                <feComposite in2="SourceGraphic" operator="atop" />
              </filter>
            </defs>
          </svg>
          <Image unoptimized className="portrait" src="/studio/kissinger-portrait-eyes.webp" width="704" height="880" alt="Cartoon of Kissinger resting her cheek in her hand in a pink striped top" fetchPriority="high" />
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
