import { SurfGuardRecord } from './SurfGuardRecord';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
import { memberMenu, SURFGUARD_COMPARISONS } from '../../data/surfguard-comparisons';

type Props = { kind: string; onInspect: (src: string) => void; compact?: boolean };

const beforeRatio: Record<string, string> = {
  'dashboard-comparison': '2324/1110', 'member-search-comparison': '1361/585', 'member-details-comparison': '1298/1114',
};

function MenuEntry({ onInspect }: Pick<Props, 'onInspect'>) {
  return <div className="sg-menu-entry case-comparison">
    <header>
      <h3 className="case-study-heading"><span className="sg-step">01</span>{memberMenu.title}</h3>
      <p>{memberMenu.summary}</p>
      <div className="sg-menu-detail" aria-hidden="true">
        <PortfolioImage original src={memberMenu.src} alt="" width={1512} height={982} />
      </div>
      {memberMenu.source && <a className="study-source" href={memberMenu.source.url} target="_blank" rel="noopener noreferrer">{memberMenu.source.label}</a>}
    </header>
    <figure>
      <button type="button" onClick={() => onInspect(memberMenu.src)} aria-label="Enlarge SurfGuard Menu">
        <PortfolioImage src={memberMenu.src} alt={memberMenu.alt} width={1512} height={982} sizes="(max-width: 767px) 100vw, 55vw" />
        <EnlargeIcon />
      </button>
    </figure>
  </div>;
}

/** Keep full captures zoomable and the reconstructed wireframe static. */
export function SurfGuardComparisons({ kind, onInspect, compact = false }: Props) {
  if (kind === 'member-menu') return <MenuEntry onInspect={onInspect}/>;
  const comparison = SURFGUARD_COMPARISONS[kind];
  if (!comparison) return null;
  const { before, wireframe, after } = comparison;
  const screens = wireframe ? [before, wireframe, after] : [before, after];
  return <section className="case-comparison" aria-label={`${comparison.title} before and after`}>
    {!compact && <header>
      <h3 className="case-study-heading text-2xl font-semibold text-white md:text-3xl">
        {comparison.steps && <span className="sg-step">{comparison.steps}</span>}{comparison.title}
      </h3>
      {comparison.summary && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">{comparison.summary}</p>}
    </header>}
    <div className="case-comparison-grid">
      {screens.map(screen => <figure key={screen.src}>
        <figcaption>{screen.label}</figcaption>
        {screen === wireframe ?
          <PortfolioImage original className="sg-dashboard-frame" src={wireframe.src} alt={wireframe.alt} width={1920} height={1208} draggable={false}/>
        : <button type="button" onClick={() => onInspect(screen.src)} aria-label={`Enlarge ${screen.label}: ${comparison.title}`}>
          <PortfolioImage src={screen.src} alt={screen.alt} style={{aspectRatio: screen === comparison.before ? beforeRatio[kind] : kind === "member-details-comparison" ? "780/1140" : "1512/982"}} className="block h-auto w-full" sizes="(min-width: 1024px) 40vw, 100vw" />
          <EnlargeIcon />
        </button>}
        {screen.decision && <p className="case-comparison-caption">{screen.decision}</p>}
      </figure>)}
    </div>
    {!compact && kind === 'member-details-comparison' && <SurfGuardRecord/>}
    {kind === 'dashboard-comparison' && <p className="case-comparison-caption">Desktop overview · prototype values shown for illustration.</p>}
  </section>;
}
