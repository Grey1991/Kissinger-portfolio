import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
import type { CaseScreen as Screen } from '../../data/case-study-presentation';

export function ScreenFigure({ screen, onInspect, className = '' }: { screen: Screen; onInspect: (src: string) => void; className?: string }) {
  return <figure className={`min-w-0 ${className}`}>
    <p className="mb-3 text-xs font-medium tracking-wide text-slate-300">{screen.label}</p>
    <button type="button" onClick={() => onInspect(screen.src)} aria-label={`Enlarge: ${screen.alt}`} className="group relative block w-full overflow-hidden rounded-lg border border-white/10 bg-[#111827] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6bbff]">
      {screen.frame === 'member-search' ? <div className="sg-filter-preview" aria-hidden="true">
        {[0, 1].map(part => <span key={part}><PortfolioImage original src={screen.src} alt=""/></span>)}
      </div> : <div>
        <PortfolioImage src={screen.src} alt={screen.alt} className="h-auto w-full" sizes="(min-width: 1024px) 75vw, 100vw" />
      </div>}
      <EnlargeIcon />
    </button>
    <figcaption className="mt-3 text-xs leading-relaxed text-slate-500">
      {screen.caption}
      {screen.source && <div><a href={screen.source.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex study-source">{screen.source.label}</a></div>}
    </figcaption>
  </figure>;
}

