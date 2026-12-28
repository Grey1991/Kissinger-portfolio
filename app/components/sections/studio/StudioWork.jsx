import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { PortfolioImage } from "../../ui/PortfolioImage";
import { featured, moreWork } from "../../../data/studio-projects";
import { CASE_PRESENTATIONS } from "../../../data/case-study-presentation";
import { useYarnPlay } from "../../../hooks/useYarnPlay";
import { YarnRail } from "./YarnRail";
import { FolderPaper } from "./FolderPaper";

const sheetSizes = "(max-width: 700px) 80vw, (max-width: 1020px) 40vw, 360px";

function ProjectFolder({ project, onSelect }) {
  const { id, sheets, cover, productType } = project;
  const { name, purpose } = CASE_PRESENTATIONS[id];
  return (
    <article className="project" id={id}>
      <button className="project-link" onClick={() => onSelect(id)} aria-label={`View ${name} case study: ${productType}`}>
        <span className="stack" data-has-cover={cover ? true : undefined} aria-hidden="true">
          {Object.entries(sheets).map(([layer, src]) => cover ? (
            <span key={layer} className={`sheet ${layer}`}>
              <PortfolioImage className="page-screenshot" src={src} sizes={sheetSizes} alt="" />
            </span>
          ) : (
            <PortfolioImage key={layer} className={`sheet ${layer}`} src={src} sizes={sheetSizes} alt="" />
          ))}
          {cover && <PortfolioImage className="folder-cover" src={cover} sizes={sheetSizes} alt="" />}
          <span className="folder">
            <FolderPaper projectId={id} />
            <span className="project-meta">{productType}</span>
            <span className="project-title">{name}<ArrowUpRight size={23} /></span>
          </span>
        </span>
        <span className="project-copy">
          <span className="project-summary">{purpose}</span>
        </span>
      </button>
    </article>
  );
}

export function StudioWork({ onSelect, paused }) {
  const section = useRef(null);
  useYarnPlay(section, paused);
  return (
    <section className="work wrapper" id="work" aria-labelledby="work-heading" ref={section}>
      <div className="section-heading" id="works">
        <div className="heading-group"><div>
          <h2 id="work-heading">Featured projects</h2>
          <p>Enterprise platforms, fintech and digital services.</p>
        </div></div>
        <a className="pill secondary" href="#more-work">More projects <ArrowUpRight size={16} /></a>
      </div>
      <YarnRail />
      <div className="projects">
        {featured.map(project => <ProjectFolder key={project.id} project={project} onSelect={onSelect} />)}
      </div>
      <section className="archive" id="more-work" aria-labelledby="more-title">
        <h2 id="more-title">More projects</h2>
        <ul>{moreWork.map(({ id, cover, productType }) => (
          <li key={id}><button onClick={() => onSelect(id)}>
            <span className={`tile tile-${id}`}>
              <PortfolioImage src={cover} sizes="(max-width:680px) 72vw, 360px" alt="" />
              <ArrowUpRight aria-hidden="true" />
            </span>
            <strong>{CASE_PRESENTATIONS[id].name}</strong>
            <span>{productType}</span>
          </button></li>
        ))}</ul>
      </section>
    </section>
  );
}
