import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

type StreamProps = {
  title: string;
  kind: 'survey' | 'records' | 'conversation';
  children: (copy: boolean) => ReactNode;
};

// Keep the real scroll position in sync, so a swipe, wheel or keyboard focus
// can take over at any point without snapping back to the start of the reel.
export function ResearchStream({ title, kind, children }: StreamProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const vertical = kind === 'conversation';
  const drag = useRef<{x: number; left: number; moved: boolean} | null>(null);

  useEffect(() => {
    const box = viewport.current;
    const track = box?.firstElementChild;
    const group = track?.firstElementChild;
    if (!box || !(track instanceof HTMLElement) || !(group instanceof HTMLElement) || paused) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const axis = vertical ? 'scrollTop' : 'scrollLeft';
    const speed = vertical ? 13 : kind === 'survey' ? 40 : 23;
    let period = 0;
    let visible = false;
    let hovering = false;
    let touching = false;
    let frame = 0;
    let previous = 0;
    let position = 0;
    let resumeAfter = 0;

    function advance(now: number) {
      if (!box || !(track instanceof HTMLElement)) return;
      // Trackpads and touch scrolling can coast after the pointer is released.
      if (previous && Math.abs(box[axis] - position) > 1) {
        previous = 0;
        resumeAfter = now + 2200;
        track.style.transform = '';
      }
      if (now >= resumeAfter && period > 0) {
        if (!previous) position = box[axis];
        const delta = previous ? Math.min(50, now - previous) : 0;
        previous = now;
        position = (position + delta * speed / 1000) % period;
        box[axis] = Math.round(position);
        // Retain fractions of a pixel on displays with integer scroll offsets.
        const fraction = Math.round(position) - position;
        track.style.transform = vertical ? `translateY(${fraction}px)` : `translateX(${fraction}px)`;
      }
      frame = requestAnimationFrame(advance);
    }

    const update = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      track.style.transform = '';
      if (visible && !reduce.matches && !hovering && !touching && !box.matches(':focus-visible, :has(:focus-visible)')) {
        frame = requestAnimationFrame(advance);
      }
    };
    // A stationary cursor can enter a strip when the page scrolls under it.
    // Pause only when the reader moves the mouse over the material.
    const finePointer = window.matchMedia('(hover: hover)');
    const hover = (e: PointerEvent) => {
      if (hovering || e.pointerType !== 'mouse' || !finePointer.matches) return;
      hovering = true;
      update();
    };
    const leave = () => { hovering = false; update(); };
    const hold = () => { touching = true; update(); };
    const release = () => { if (touching) { touching = false; defer(); } };
    const defer = () => { resumeAfter = performance.now() + 2200; update(); };
    const onFocus = () => queueMicrotask(update);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !box[axis]) resumeAfter = performance.now() + 1200;
      update();
    });
    const size = new ResizeObserver(() => {
      period = vertical ? group.offsetHeight : group.offsetWidth;
      update();
    });
    size.observe(group);
    observer.observe(box);
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    reduce.addEventListener('change', update, options);
    box.addEventListener('pointermove', hover, options);
    box.addEventListener('pointerleave', leave, options);
    box.addEventListener('pointerdown', hold, options);
    window.addEventListener('pointerup', release, options);
    box.addEventListener('pointercancel', release, options);
    box.addEventListener('wheel', defer, options);
    box.addEventListener('focusin', onFocus, options);
    box.addEventListener('focusout', onFocus, options);
    return () => {
      visible = false;
      events.abort();
      size.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      track.style.transform = '';
    };
  }, [kind, vertical, paused]);

  return <div className={`nt-stream nt-stream-${kind}`} data-case-motion="visual" data-paused={paused}>
    <div className="nt-stream-heading">
      <h4>{title}</h4>
      <button type="button" aria-label={(paused ? 'Play ' : 'Pause ') + title} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={19}/> : <Pause size={19}/>}
      </button>
    </div>
    <div className="nt-scroll" ref={viewport} role="region" aria-label={title} tabIndex={0}
      onPointerDown={e=>{
        drag.current = null;
        if (!vertical && e.pointerType === 'mouse' && !e.button) {
          drag.current = {x:e.clientX, left:e.currentTarget.scrollLeft, moved:false};
        }
      }}
      onPointerMove={e=>{
        const start = drag.current;
        if (!start || !e.buttons) return;
        const dx = e.clientX - start.x;
        if (Math.abs(dx) > 5 && !start.moved) {
          e.currentTarget.setPointerCapture(e.pointerId);
          start.moved = true;
        }
        if (start.moved) e.currentTarget.scrollLeft = start.left - dx;
      }}
      onClickCapture={e=>{if (drag.current?.moved && e.detail) e.stopPropagation()}}>
      <div className="nt-roll">
        <div>{children(false)}</div>
        <div aria-hidden="true">{children(true)}</div>
      </div>
    </div>
  </div>;
}
