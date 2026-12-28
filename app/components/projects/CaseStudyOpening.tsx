import { ArrowDown, ExternalLink } from 'lucide-react';
import { CASE_PRESENTATIONS } from '../../data/case-study-presentation';
import { openingPrints } from '../../data/case-opening-art';
import { PortfolioImage } from '../ui/PortfolioImage';
import '../../styles/sls-opening.css';

type Props = {
  project: { id: string; image?: string };
  onInspect: (src: string) => void;
  highlightId?: string;
  onNavigate: (id: string) => void;
};

export function CaseStudyOpening({ project, onInspect, onNavigate, highlightId }: Props) {
  const study = CASE_PRESENTATIONS[project.id];
  const prints = openingPrints(project.id, project.image);
  if (!study || !prints) return null;
  return (
    <section id="case-overview" className="case-opening sls-opening" tabIndex={-1} aria-label={`${study.name} overview`}>
      <div className="sls-opening-stage">
        <header>
          <p className="sls-opening-label">
            {study.category}
            {study.status && <span className="case-opening-status"><span aria-hidden="true" />{study.status}</span>}
          </p>
          <h2>
            {study.name}
            <svg viewBox="0 0 154 16" aria-hidden="true">
              <path pathLength="1" d="M3 11Q37 3 78 6T151 4M33 14Q73 9 106 11" />
            </svg>
          </h2>
          <p className="sls-opening-purpose">{study.purpose ?? study.headline}</p>
          <p className="sls-opening-role">{study.contribution.split(' · ')[0]}</p>
          <button className="case-opening-link" type="button" onClick={() => onNavigate(highlightId ?? study.navigation[0].id)}>
            Explore the design <ArrowDown size={16} aria-hidden="true" />
          </button>
          {study.prototypeUrl && <a className="case-prototype-link" href={study.prototypeUrl} target="_blank" rel="noopener noreferrer">
            Open clickable prototype <ExternalLink size={14} aria-hidden="true" />
          </a>}
        </header>
        <div className="sls-prints">
          <button type="button" className="sls-patrol-print" onClick={() => onInspect(prints.back)} aria-label={`Enlarge ${prints.backAlt}`}>
            <span><PortfolioImage src={prints.back} alt={prints.backAlt} loading="eager" sizes="(min-width: 760px) 65vw, 110vw" /></span>
          </button>
          <button type="button" className="sls-device-print" onClick={() => onInspect(prints.frontOriginal)} aria-label={`Enlarge ${prints.frontAlt}`}>
            <PortfolioImage src={prints.front} alt={prints.frontAlt} loading="eager" sizes="(min-width: 760px) 36vw, 68vw" />
          </button>
        </div>
      </div>
    </section>
  );
}
