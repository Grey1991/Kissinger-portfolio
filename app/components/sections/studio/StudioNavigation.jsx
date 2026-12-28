import Image from "next/image";
import { useEffect, useState } from "react";

const shortcuts = [
  { icon: "home", href: "#top", label: "Home" },
  { icon: "work", href: "#work", label: "Work" },
  { icon: "archive", href: "#more-work", label: "More projects" },
  { icon: "yarn", href: "#skills", label: "How I work" },
  { icon: "about", href: "#about", label: "About" },
];

export function StudioNavigation() {
  const [location, setLocation] = useState("#top");
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    const studio = document.querySelector(".studio-portfolio");
    const hero = studio.querySelector(".hero");
    const about = studio.querySelector("#about");
    const skills = studio.querySelector("#skills");
    const archive = studio.querySelector("#more-work");
    let anchor = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - innerHeight));
      if (y <= 16 || Math.abs(y - anchor) >= 10) {
        setCollapsed(y > 16 && y > anchor);
        anchor = y;
      }
      const inHero = hero.getBoundingClientRect().bottom >= innerHeight * 0.36;
      if (inHero) setLocation("#top");
      else if (about.getBoundingClientRect().top < innerHeight * 0.65) setLocation("#about");
      else if (skills.getBoundingClientRect().top < innerHeight * 0.45) setLocation("#skills");
      else if (archive.getBoundingClientRect().top < innerHeight * 0.45) setLocation("#more-work");
      else setLocation("#work");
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
    <nav className="dock" data-collapsed={collapsed} aria-label="Page shortcuts">
      {shortcuts.map(({ icon, href, label }) => (
        <a key={href} href={href} aria-label={label} aria-current={location === href ? "location" : undefined}>
          <Image unoptimized src={icon === "yarn" ? "/studio/yarn.webp" : `/studio/dock-${icon}.webp`} width={28} height={28} alt="" />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
