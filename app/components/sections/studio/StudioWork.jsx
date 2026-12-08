import Image from "next/image";
import { useRef } from "react";
import { featured, moreWork } from "../../../data/studio-projects";
import { useYarnPlay } from "../../../hooks/useYarnPlay";
import { YarnRail } from "./YarnRail";

export function StudioWork({ onSelect, paused }) {
  const section = useRef(null);
  useYarnPlay(section, paused);
  return (
    <section className="work wrapper" id="work" aria-labelledby="work-heading" ref={section}>
      <div className="section-heading" id="works">
        <div className="heading-group"><div>
          <h2 id="work-heading">Featured projects</h2>
          <p>Fintech, commerce and member services.</p>
        </div></div>
        <a className="pill secondary" href="#more-work">More projects</a>
      </div>
      <YarnRail />
      <div className="projects">
        {featured.map(({ id, title, kind, image, layout, summary, role }) => (
          <article className="project" id={id} key={id}>
            <button className="project-link" onClick={() => onSelect(id)} aria-label={`View ${title} case study`}>
              <span className={`stack stack-${layout}`} aria-hidden="true">
                {["back", "mid", "front"].map((layer, index) => (
                  <Image unoptimized key={layer} className={`sheet ${layer}`} src={`/studio/${image}${["-a","-b",""][index]}.webp`} width={640} height={380} alt="" />
                ))}
              </span>
              <span className="project-copy">
                <span className="project-title">{title}</span>
                <span className="project-meta">{kind}</span>
                <span className="project-summary">{summary}</span>
                <span className="project-role"><span>My role</span> {role}</span>
                <span className="case-action">View case study</span>
              </span>
            </button>
          </article>
        ))}
      </div>
      <section className="archive" id="more-work" aria-labelledby="more-title">
        <h2 id="more-title">More work</h2>
        <ul>{moreWork.map(([id, name, scope]) => (
          <li key={id}><button onClick={() => onSelect(id)}>{name}<span>{scope}</span></button></li>
        ))}</ul>
      </section>
    </section>
  );
}
