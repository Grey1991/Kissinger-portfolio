import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CodeXml, Component, TabletSmartphone, Users, Workflow } from 'lucide-react';
import { guardOwnership, guardTeam, type OwnershipScreen } from '../../data/surfguard-ownership';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';

const icons = { prototype: Workflow, library: Component, devices: TabletSmartphone, handoff: CodeXml };

type Props = { title: string; onInspect: (src: string) => void; onNavigate: (section: string) => void };

export function SurfGuardOwnership({ title, onInspect, onNavigate }: Props) {
  const [active, setActive] = useState(0);
  const [examples, setExamples] = useState({ prototype: 0, library: 0, devices: 0, handoff: 0 });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number | undefined>(undefined);
  const cancelHover = () => window.clearTimeout(hoverTimer.current);
  useEffect(() => cancelHover, []);

  function select(index: number) {
    cancelHover();
    setActive(index);
  }

  function renderScreen({ src, alt, board, crop }: OwnershipScreen & { crop?: boolean }) {
    if (board) return (
      <button key={src} type="button" onClick={() => onInspect(src)} aria-label={'Enlarge ' + alt}>
        {board.frames.map(([left, top, width], i) => (
          <span className="sg-board-frame" key={i}>
            <PortfolioImage src={src} alt="" original style={{
              width: (board.width / width) * 100 + '%',
              transform: `translate(${-left * 100 / board.width}%, ${-top * 100 / 860}%)`,
            }} />
          </span>
        ))}
        <span className="sg-board-title">{board.title}</span>
        <EnlargeIcon />
      </button>
    );
    const image = <PortfolioImage src={src} alt={alt} original />;
    return (
      <button key={src} type="button" onClick={() => onInspect(src)} aria-label={'Enlarge ' + alt}>
        {crop ? <span className="sg-check-crop">{image}</span> : image}
        <EnlargeIcon />
      </button>
    );
  }

  return (
    <div className="sg-ownership">
      <h3 className="case-study-heading">{title}</h3>
      <div className="sg-ownership-list" role="tablist" aria-orientation="vertical" aria-label="Preview my work">
        {guardOwnership.map(({ id, title, text }, index) => {
          const Icon = icons[id];
          return (
            <button key={id} type="button" role="tab" id={'sg-work-' + id}
              ref={button => { tabs.current[index] = button; }}
              aria-selected={active === index} aria-controls={'sg-preview-' + id} tabIndex={active === index ? 0 : -1}
              onKeyDown={event => {
                const count = guardOwnership.length;
                const targets: Record<string, number> = {
                  ArrowUp: (index + count - 1) % count, ArrowDown: (index + 1) % count, Home: 0, End: count - 1,
                };
                if (!(event.key in targets)) return;
                event.preventDefault();
                const next = targets[event.key];
                select(next);
                tabs.current[next]?.focus();
              }}
              onPointerMove={event => {
                if (event.pointerType !== 'mouse' || active === index) return;
                cancelHover();
                hoverTimer.current = window.setTimeout(() => select(index), 85);
              }}
              onPointerLeave={cancelHover}
              onClick={() => select(index)}>
              <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
              <span><strong>{title}</strong>{text}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <figure id="sg-ownership-preview">
        <div className="sg-ownership-stage">
          {guardOwnership.map((item, index) => (
            <div key={item.id} data-view={item.id} role="tabpanel" id={'sg-preview-' + item.id}
              aria-labelledby={'sg-work-' + item.id} inert={active !== index}>
              {item.previews.map(({ id, screens }, i) => (
                <div className="sg-variants" key={id} id={'sg-variants-' + id} data-variant={id}
                  inert={examples[item.id] !== i}>
                  {id === 'checks' ? (
                    <>
                      <div className="sg-check-question">
                        <strong>Switching clubs</strong>
                        <span>I checked that staff could still see and act on the WWCC alert.</span>
                      </div>
                      {screens.map((screen, device) => (
                        <div key={screen.src} className={device === 0 ? 'sg-check-tablet' : 'sg-check-phone'}>
                          {renderScreen({ ...screen, crop: true })}
                          <span><strong>{device === 0 ? 'Tablet' : 'Phone'}</strong>
                            {device === 0 ? 'One alert above both clubs.' : 'Text wraps. Edit stays visible.'}
                          </span>
                        </div>
                      ))}
                    </>
                  ) : screens.map(renderScreen)}
                </div>
              ))}
            </div>
          ))}
        </div>
        <figcaption>
          {guardOwnership.map(({ id, title, previews }, i) => (
            <div key={id} inert={i !== active}>
              {previews.length === 1 ? <span>{previews[0].label}</span> : (
                <div className="sg-variant-switch" role="group" aria-label={title + ' examples'}>
                  {previews.map((preview, j) => (
                    <button key={preview.id} type="button" aria-pressed={examples[id] === j}
                      aria-controls={'sg-variants-' + preview.id}
                      onClick={() => setExamples(current => ({ ...current, [id]: j }))}>
                      {preview.label}
                    </button>
                  ))}
                </div>
              )}
              <span className="sg-variant-links">
                {previews[examples[id]].links.map(link => 'section' in link
                  ? <button key={link.section} type="button" onClick={() => onNavigate(link.section)}>
                      {link.label}<ArrowRight size={15} aria-hidden="true" />
                    </button>
                  : <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.label}<ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                )}
              </span>
            </div>
          ))}
        </figcaption>
      </figure>
      <div className="sg-ownership-team">
        <Users size={18} aria-hidden="true" /><strong>Team</strong>
        <ul>{guardTeam.map(role => <li key={role}>{role}</li>)}</ul>
      </div>
    </div>
  );
}
