'use client';

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Pointer } from 'lucide-react';
import type { Box, JoinDetail } from '../../data/member-join-comparison';
import { position } from './JoinScreen';

// The two contact screenshots share a session, including the gap between frames.
export function useJoinLens() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timeout = useRef<number>(undefined);
  const cancel = useCallback(() => window.clearTimeout(timeout.current), []);
  const show = () => { cancel(); setOpen(true); };
  const hide = useCallback(() => { cancel(); setOpen(false); }, [cancel]);
  const inside = useCallback((target: EventTarget | null) =>
    target instanceof Element && target.closest<HTMLElement>('[data-join-lens]')?.dataset.joinLens === id, [id]);
  const leave = () => {
    cancel();
    timeout.current = window.setTimeout(() => {
      if (!inside(document.activeElement) || !document.activeElement?.matches('input,:focus-visible')) setOpen(false);
    }, 240);
  };
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => { if (!inside(e.target)) hide(); };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      const group = document.activeElement?.closest<HTMLElement>('[data-join-lens]');
      if (group?.dataset.joinLens === id) group.querySelector('button')?.focus({preventScroll:true});
      hide();
    };
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('focusin', outside, true);
    window.addEventListener('keydown', escape, true);
    return () => {
      cancel();
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('focusin', outside, true);
      window.removeEventListener('keydown', escape, true);
    };
  }, [open,id,hide,inside,cancel]);
  return { id, open, show, hide, leave, cancel };
}

type LensProps = {
  lens: ReturnType<typeof useJoinLens>;
  detail: JoinDetail;
  label: string;
  areas: { bounds: Box; content: ReactNode }[];
};

export function JoinLens({lens, detail, label, areas}: LensProps) {
  return <div data-join-lens={lens.id} data-open={lens.open}
    onPointerEnter={e => { if (e.pointerType === 'mouse') lens.show(); }}
    onPointerLeave={e => { if (e.pointerType === 'mouse') lens.leave(); }}
    onPointerDown={e => { if (e.target === e.currentTarget) lens.hide(); }}
    onFocus={lens.cancel}>
    {detail.focus.map((rect,i) => <button type="button" key={i} className="mj-outline mj-trigger"
      tabIndex={i ? -1 : 0} aria-expanded={lens.open} aria-label={i ? 'Explore the running total' : label}
      style={position(detail,rect)} onClick={e => { if (lens.open && !e.detail) lens.hide(); else lens.show(); }}>
      {!i && <span><Pointer size={15} aria-hidden="true"/></span>}
    </button>)}
    {areas.map(({bounds,content}, i) => {
      const [x,y,w,h] = detail.focus[i];
      const [left,top,width,height] = bounds;
      const dx = (x+w/2-left-width/2)/width*100;
      const dy = (y+h/2-top-height/2)/height*100;
      return <div key={i} className="mj-zoom" inert={!lens.open} style={{
        ...position(detail,bounds),
        transform: lens.open ? 'none' : `translate(${dx}%,${dy}%) scale(${w/width},${h/height})`,
      }}>{content}</div>;
    })}
  </div>;
}
