import { useEffect, useState } from "react";

export function StudioNavigation() {
  const [location, setLocation] = useState(null);
  useEffect(() => {
    const studio = document.querySelector(".studio-portfolio");
    const hero = studio.querySelector(".hero");
    const about = studio.querySelector("#about");
    const onScroll = () => {
      const inHero = hero.getBoundingClientRect().bottom >= innerHeight * 0.36;
      setLocation(inHero ? null : about.getBoundingClientRect().top < innerHeight * 0.65 ? "#about" : "#work");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const heroObserver = new IntersectionObserver(([entry]) => hero.classList.toggle("offscreen", !entry.isIntersecting));
    heroObserver.observe(hero);
    const cards = studio.querySelectorAll(".project");
    const cardObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("waiting");
          cardObserver.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px 30px" });
    for (const card of cards) {
      if (card.getBoundingClientRect().top > innerHeight) card.classList.add("waiting");
      cardObserver.observe(card);
    }
    studio.classList.add("motion-ready");
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      heroObserver.disconnect();
      cardObserver.disconnect();
      studio.classList.remove("motion-ready");
    };
  }, []);
  return (
    <nav className="dock" aria-label="Page shortcuts" hidden={!location}>
      <a href="#top">Home</a>
      <a href="#work" aria-current={location === "#work" ? "location" : undefined}>Work</a>
      <a href="#about" aria-current={location === "#about" ? "location" : undefined}>About</a>
    </nav>
  );
}
