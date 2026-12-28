import { ArrowUpRight } from 'lucide-react';
import { CASE_PRESENTATIONS } from '../../data/case-study-presentation';
import { RESUME_DATA } from '../../data/resume-data';
import { nextHomeProject } from '../../data/studio-projects';
import { PortfolioImage } from '../ui/PortfolioImage';

type Props = {
  projectId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
};

export function CaseStudyFooter({ projectId, onSelect, onClose }: Props) {
  const next = nextHomeProject(projectId);
  const { email, linkedin } = RESUME_DATA.contact;
  return (
    <footer className="case-ending">
      {next && <button type="button" className="case-next" onClick={() => onSelect(next.id)}>
        <PortfolioImage src={next.cover} sizes="(max-width: 600px) 100px, 224px" alt="" />
        <span className="case-next-copy">
          <span>Next project</span>
          <strong>{CASE_PRESENTATIONS[next.id].name}</strong>
          <span>{next.productType}</span>
        </span>
        <span className="case-next-arrow"><ArrowUpRight aria-hidden="true" /></span>
      </button>}
      <div className="case-ending-links">
        <button type="button" onClick={onClose}>
          <PortfolioImage src="/studio/dock-work.webp" original width={28} height={28} alt="" />
          Back to work
        </button>
        <a href={`mailto:${email}`}>{email}</a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
