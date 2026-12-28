import { useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { guardInputs } from '../../data/surfguard-study';
import { PortfolioImage } from '../ui/PortfolioImage';
import { ResearchSketch } from './ResearchSketch';

type Props = { onInspect: (src: string) => void };

export function SurfGuardPriorities({ onInspect }: Props) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const hover = useRef<number | undefined>(undefined);
  const cancelHover = () => window.clearTimeout(hover.current);
  useEffect(() => cancelHover, []);

  function select(index: number) {
    cancelHover();
    setActive(index);
  }

  return (
    <section className="sg-priorities" aria-label="Administrator decisions">
      <div className="sg-priority-tabs" role="tablist" aria-label="Administrator tasks">
        {guardInputs.map(({ id, task, short }, index) => (
          <button key={id} id={'sg-task-' + id} role="tab" type="button"
            aria-selected={index === active} aria-controls={'sg-decision-' + id}
            tabIndex={index === active ? 0 : -1}
            ref={node => { tabs.current[index] = node; }}
            onPointerEnter={event => {
              if (event.pointerType !== 'mouse' || index === active) return;
              cancelHover();
              hover.current = window.setTimeout(() => select(index), 110);
            }}
            onPointerLeave={cancelHover}
            onClick={() => select(index)}
            onKeyDown={event => {
              const count = guardInputs.length;
              const next: Record<string, number> = {
                ArrowLeft: (index + count - 1) % count, ArrowRight: (index + 1) % count, Home: 0, End: count - 1,
              };
              if (!(event.key in next)) return;
              event.preventDefault();
              select(next[event.key]);
              tabs.current[next[event.key]]?.focus();
            }}>
            <ResearchSketch index={index} />
            <span>{task}</span><span>{short}</span>
          </button>
        ))}
        <span aria-hidden="true" style={{ transform: `translateX(${active * 100}%)` }} />
      </div>
      <div className="sg-priority-panels research-outcome">
        {guardInputs.map(({ id, method, question, reason, module, src, alt, crop }, index) => (
          <article key={id} id={'sg-decision-' + id} role="tabpanel" aria-labelledby={'sg-task-' + id}
            inert={index !== active} aria-hidden={index !== active}>
            <div>
              <span>{method}</span>
              <h4>{question}</h4>
              <p>{reason}</p>
            </div>
            <button type="button" onClick={() => onInspect(src)} aria-label={'View full screen · ' + module}>
              <span className="sg-priority-crop" style={{ aspectRatio: `${crop.width} / ${crop.height}` }}>
                <PortfolioImage original src={src} alt={alt} style={{
                  width: `${100 * crop.originalWidth / crop.width}%`,
                  left: `${-100 * crop.x / crop.width}%`,
                  top: `${-100 * crop.y / crop.height}%`,
                }} />
              </span>
              <span className="sg-priority-caption">
                {module}<span>View full screen<Maximize2 size={14} aria-hidden="true" /></span>
              </span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
