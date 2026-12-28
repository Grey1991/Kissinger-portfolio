import { ArrowRight, Maximize2 } from 'lucide-react';
import { slsGallery } from '../../data/sls-gallery';
import { workflows, type WorkflowScreen } from '../../data/sls-workflows';
import { PortfolioImage } from '../ui/PortfolioImage';

type Props = { onInspect: (src: string) => void; onNavigate: (id: string) => void };
const screenCount = slsGallery.reduce((sum, group) => sum + group.screenshots.length, 0);

function ScreenDetail({ screen, onInspect }: { screen: WorkflowScreen; onInspect: Props['onInspect'] }) {
  const { label, src, alt, crop, focus } = screen;
  const [left, top, width, height] = crop;
  const [x, y, w, h] = focus;
  const portrait = height > width;
  const horizontal = (n: number) => `${100 * n / width}%`;
  const vertical = (n: number) => `${100 * n / height}%`;

  return <button type="button" className="workflow-detail" onClick={() => onInspect(src)}
    aria-label={`Enlarge full screen for ${label}`}>
    <span className="workflow-label">{label}<Maximize2 size={14} aria-hidden="true"/></span>
    <span className="workflow-crop" style={{ aspectRatio: `${width} / ${height}` }}>
      <PortfolioImage src={src} alt={alt} sizes={portrait ? '250px' : '(max-width: 560px) 190vw, 950px'}
        style={{ width: horizontal(portrait ? width : 840), left: horizontal(-left), top: vertical(-top) }}/>
      <span aria-hidden="true" style={{ left: horizontal(x - left), top: vertical(y - top), width: horizontal(w), height: vertical(h) }}/>
    </span>
  </button>;
}

export function SlsWorkflows({ onInspect, onNavigate }: Props) {
  return <section className="sls-workflows" aria-label="Member and club workflows">
    {workflows.map(({ id, topic, question, decision, screens }) => (
      <article key={id} id={`hub-${id}`} aria-labelledby={`${id}-question`}>
        <div className="workflow-copy">
          <span>{topic}</span>
          <h3 id={`${id}-question`}>{question}</h3>
          <p>{decision}</p>
        </div>
        <div className="workflow-examples">
          {screens.map(screen => <ScreenDetail key={screen.src} screen={screen} onInspect={onInspect}/>)}
        </div>
      </article>
    ))}
    <button type="button" className="award-gallery-link" onClick={() => onNavigate('selected-screens')}>
      Explore all {screenCount} screens across {slsGallery.length} workflows <ArrowRight size={16} aria-hidden="true"/>
    </button>
  </section>;
}
