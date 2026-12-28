import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bookmark, Maximize2 } from 'lucide-react';
import { SURFGUARD_FORM_EVIDENCE } from '../../data/surfguard-form-evidence';
import { initialFavourites, releasedExamples, shortcutExamples, type Shortcut } from '../../data/surfguard-study';
import { PortfolioImage } from '../ui/PortfolioImage';

type Props = { onInspect: (src: string) => void };
const menu = SURFGUARD_FORM_EVIDENCE.context;

function ShortcutDemo() {
  const [items, setItems] = useState(initialFavourites);
  const [notice, setNotice] = useState('');
  const list = useRef<HTMLUListElement>(null);
  const previousPositions = useRef(new Map<string, DOMRect>());
  const [preview, setPreview] = useState<Shortcut | null>(null);

  function toggle(task: Shortcut) {
    previousPositions.current.clear();
    for (const row of list.current?.children ?? []) {
      previousPositions.current.set(row.textContent ?? '', row.getBoundingClientRect());
    }
    const remove = items.includes(task);
    setItems(remove ? items.filter(item => item !== task) : [task, ...items]);
    setNotice(remove ? task + ' removed from Favourites' : task + ' added to Favourites');
  }

  // Move existing shortcuts to their new positions, including wrapped rows on phones.
  useLayoutEffect(() => {
    if (!notice || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const row of list.current?.children ?? []) {
      const before = previousPositions.current.get(row.textContent ?? '');
      const after = row.getBoundingClientRect();
      const start = before
        ? { transform: `translate(${before.x - after.x}px, ${before.y - after.y}px)` }
        : { transform: 'translateY(-6px)', opacity: 0 };
      row.animate([start, { transform: 'translate(0,0)', opacity: 1 }], {
        duration: 320, easing: 'cubic-bezier(.2,.75,.25,1)',
      });
    }
  }, [items, notice]);

  return <div className="sg-shortcuts-demo">
    <div className="sg-shortcut-menu">
      <h5>Menu demo <span>Select a task to add or remove it</span></h5>
      <div role="group" aria-label="Example tasks from the SurfGuard menu">
        {shortcutExamples.map(({ task, group }) =>
          <button type="button" key={task} aria-pressed={items.includes(task)}
            aria-controls="sg-favourites" onClick={() => toggle(task)}
            onPointerEnter={e => { if (e.pointerType === 'mouse') setPreview(task); }}
            onPointerLeave={() => setPreview(null)}
            onFocus={() => setPreview(task)} onBlur={() => setPreview(null)}>
            <span>{group}</span>
            <Bookmark size={17} aria-hidden="true" />
            <strong>{task}</strong>
          </button>
        )}
      </div>
    </div>
    <div className="sg-shortcut-list" id="sg-favourites">
      <h5><Bookmark size={17} aria-hidden="true" /> Favourites</h5>
      <ul ref={list}>
        {items.map(task => <li data-related={preview === task} key={task}>{task}</li>)}
      </ul>
      {!items.length && <span>Bookmark a task to keep it here.</span>}
      <span className="sr-only" role="status">{notice}</span>
    </div>
  </div>;
}

export function SurfGuardShortcuts({ onInspect }: Props) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setActive(null);
    }
    // Close the visible preview before the parent case study handles Escape.
    window.addEventListener('keydown', dismiss, true);
    return () => window.removeEventListener('keydown', dismiss, true);
  }, [active]);

  function preview(index: number) {
    if (window.matchMedia('(hover: hover) and (min-width: 671px) and (min-height: 620px)').matches) {
      setActive(index);
    }
  }

  return <section className="ux-study sg-shortcuts" aria-labelledby="sg-persona">
    <h4 id="sg-persona">What belongs in Favourites?</h4>
    <p>Quick Access groups tasks by module. I added Favourites so staff can keep shortcuts from different modules together.</p>
    <ShortcutDemo />
    <div className="sg-menu-links">
      <button type="button" onClick={() => onInspect(menu.src)}>
        <Maximize2 size={14} aria-hidden="true"/>View original menu
      </button>
      <a href={menu.source!.url} target="_blank" rel="noopener noreferrer">
        View Figma prototype <ArrowUpRight size={15} aria-hidden="true"/>
      </a>
    </div>
    <div className="sg-released">
      <h5>In the released product</h5>
      {releasedExamples.map(({ title, insight, screen, need }, index) =>
        <div key={title}>
          <button type="button" aria-label={'Enlarge ' + title} aria-describedby={'sg-preview-' + index}
            data-preview={active === index}
            onPointerEnter={event => { if (event.pointerType === 'mouse') preview(index); }}
            onPointerLeave={() => setActive(null)}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) preview(index); }}
            onBlur={() => setActive(null)}
            onClick={() => { setActive(null); onInspect(screen.src); }}>
            <PortfolioImage original src={screen.src} alt={screen.alt} className="sg-guide-thumb" />
            <span>{title}<Maximize2 aria-hidden="true" size={12}/></span>
            <small>{insight}</small>
            <span className="sg-evidence-preview" id={'sg-preview-' + index} role="tooltip">
              <PortfolioImage original src={screen.src} alt="" />
              <strong>{need}</strong>{screen.caption}
            </span>
          </button>
          <a href={screen.source!.url} target="_blank" rel="noopener noreferrer" aria-label={screen.source!.label}>
            Guide <ArrowUpRight size={13} aria-hidden="true"/>
          </a>
        </div>
      )}
    </div>
  </section>;
}
