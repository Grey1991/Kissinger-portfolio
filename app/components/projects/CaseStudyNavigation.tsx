'use client';

import { type CSSProperties, useEffect, useId, useRef, useState } from 'react';
import { ArrowUp, Check, ChevronDown } from 'lucide-react';

type Item = { id: string; label: string };
type Props = { items: Item[]; active: string; onNavigate: (id: string) => void };

function ChapterPicker({ items, active, onNavigate }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const selected = items.find(item => item.id === active);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    // The parent case dialog handles Escape on document capture.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', dismiss);
    window.addEventListener('keydown', escape, true);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      window.removeEventListener('keydown', escape, true);
    };
  }, [open]);

  return <div className="chapter-picker" ref={root}
    onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      setOpen(true);
      const links = event.currentTarget.querySelectorAll('a');
      const current = Array.from(links).indexOf(document.activeElement as HTMLAnchorElement);
      const last = links.length - 1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? last
        : event.key === 'ArrowDown' ? (current + 1) % links.length : current <= 0 ? last : current - 1;
      requestAnimationFrame(() => links[next]?.focus());
    }}>
    <button type="button" ref={trigger} aria-controls={id} aria-expanded={open}
      data-selected={!!selected} onClick={() => setOpen(value => !value)}>
      <span>{selected?.label ?? 'More chapters'}</span><ChevronDown size={16} aria-hidden="true" />
    </button>
    <div id={id} hidden={!open} className="chapter-options">
      {items.map(item => <a key={item.id} href={`#${item.id}`}
        aria-current={item.id === active ? 'location' : undefined}
        onClick={event => {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
          onNavigate(item.id);
        }}>
        {item.label}{item.id === active && <Check size={16} aria-hidden="true" />}
      </a>)}
    </div>
  </div>;
}

export function CaseStudyNavigation({ items, active, onNavigate, customPicker }: Props & { customPicker?: boolean }) {
  const selectId = useId();
  return <nav className="case-reading-nav" aria-label="Case study chapters">
    <div className="case-reading-mobile">
      {customPicker ? <ChapterPicker items={items} active={active} onNavigate={onNavigate} /> : <>
      <label htmlFor={selectId}>Jump to</label>
      <select id={selectId} value={items.some(item => item.id === active) ? active : 'case-overview'} onChange={event => onNavigate(event.target.value)}>
        {items.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
      </select></>}
    </div>
    <div className="case-reading-desktop">
      <p className="case-reading-label">Inside the project</p>
      <ul style={customPicker ? { '--phase': Math.max(0, items.findIndex(item => item.id === active)) } as CSSProperties : undefined}>
        {(customPicker ? items : items.slice(0, 4)).map(item => <li key={item.id}><a href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined} onClick={event => { event.preventDefault(); onNavigate(item.id); }}>
          {!customPicker && item.id === 'case-overview' && <ArrowUp size={13} aria-hidden="true" />}{item.label}
        </a></li>)}
      </ul>
      {!customPicker && items.length > 4 && (
        <select aria-label="More chapters" value={items.slice(4).some(item => item.id === active) ? active : ""} onChange={event => onNavigate(event.target.value)}>
          <option value="" disabled>More chapters</option>
          {items.slice(4).map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
      )}
    </div>
  </nav>;
}
