import { ArrowRight } from 'lucide-react';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
import { PORTFOLIO_NARRATIVES } from '../../data/remaining-case-narratives';
import { NoteIntroduction } from './nootee/NoteIntroduction';

type Props = {
  project: { id: string; image?: string; details: { myRole?: string; constraints?: string } };
  onInspect: (src: string) => void;
};
export function PortfolioCaseContext({ project, onInspect }: Props) {
  const story = PORTFOLIO_NARRATIVES[project.id];
  if (!story) return null;
  if (project.id === 'nootee') return <NoteIntroduction details={project.details}/>;
  const { screen } = story;
  return <div className="space-y-7">
    <h3 className="case-study-heading text-2xl font-semibold text-white md:text-3xl">{story.title}</h3>
    <p className="max-w-3xl text-sm leading-relaxed text-slate-400">{story.purpose}</p>
    <div className={`grid items-start gap-8 ${screen.phone ? 'lg:grid-cols-[.65fr_1fr]' : 'lg:grid-cols-[1.1fr_1fr]'}`}>
      <figure className={screen.phone ? 'mx-auto w-full max-w-[18rem]' : 'min-w-0'}>
        <button type="button" onClick={() => onInspect(screen.src)} aria-label={`Enlarge: ${screen.alt}`} className="relative block w-full overflow-hidden rounded-lg border border-white/10 bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6bbff]">
          <PortfolioImage src={screen.src} alt={screen.alt} loading="eager" className="h-auto w-full" sizes={screen.phone ? '288px' : '(min-width: 1024px) 45vw, 100vw'} />
          <EnlargeIcon />
        </button>
        <figcaption className="mt-3 text-xs leading-relaxed text-slate-500">
          {screen.caption}
          {(project.id === 'surfcom' || project.id === 'jrfood') && project.image &&
            <button type="button" className="case-context-cover" onClick={() => onInspect(project.image!)}>
              {project.id === 'surfcom' ? 'View the dispatch workstation' : 'View the original project cover'} <ArrowRight size={15} aria-hidden="true" />
            </button>}
        </figcaption>
      </figure>
      <div className="space-y-6">
        <div><h4 className="mb-2 text-base font-semibold text-white">The design question</h4><p className="text-sm leading-relaxed text-slate-400">{story.question}</p></div>
        <div><h4 className="mb-2 text-base font-semibold text-white">My responsibility</h4><p className="text-sm leading-relaxed text-slate-400">{project.details.myRole}</p></div>
        <div><h4 className="mb-2 text-base font-semibold text-white">The constraints</h4><p className="text-sm leading-relaxed text-slate-400">{project.details.constraints}</p></div>
      </div>
    </div>
  </div>;
}
