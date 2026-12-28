'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { PortfolioImage } from './ui/PortfolioImage';
import { EnlargeIcon } from './ui/EnlargeIcon';
import { patterns } from '../data/surfcom-evidence';
import Lightbox from './Lightbox';
import '../styles/surfcom-highlights.css';

const images = patterns.map(item => item.imageSrc);
const count = patterns.length;
const wrap = (index: number) => (index + count) % count;
const number = (value: number) => String(value).padStart(2, '0');

export default function PatternCards({ onLightboxChange }: { onLightboxChange?: (isOpen: boolean) => void }) {
  const [current, setCurrent] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [pressed, setPressed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; id: number; moved: boolean } | null>(null);
  const preview = useRef<{ target: HTMLElement; timer: number } | null>(null);
  const running = visible && motionAllowed && !hovered && !keyboardFocus && !pressed && !expanded;

  useEffect(() => {
    const frame = viewport.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setMotionAllowed(!motion.matches);
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .55;
      update();
    }, { threshold: .55 });
    observer.observe(frame);
    syncMotion();
    motion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      window.clearTimeout(preview.current?.timer);
      motion.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setCurrent(wrap(current + 1)), 5000);
    return () => window.clearTimeout(timer);
  }, [current, running]);

  function show(index: number) {
    window.clearTimeout(preview.current?.timer);
    setCurrent(wrap(index));
  }

  function leavePreview() {
    window.clearTimeout(preview.current?.timer);
    preview.current = null;
  }

  // A stationary pointer must not trigger the next slide as it moves into place.
  function hover(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.buttons || drag.current) return;
    if (!hovered) setHovered(true);
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-preview]');
    if (target === preview.current?.target) return;
    leavePreview();
    if (target) {
      const index = Number(target.dataset.preview);
      preview.current = { target, timer: window.setTimeout(() => show(index), 240) };
    }
  }

  function toggleLightbox(open: boolean) {
    leavePreview();
    setHovered(false);
    setExpanded(open);
    onLightboxChange?.(open);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) < 6 && !start.moved) return;
    const frame = event.currentTarget;
    if (!start.moved) {
      start.moved = true;
      frame.setPointerCapture(event.pointerId);
      frame.dataset.dragging = 'true';
    }
    const max = frame.clientWidth * .5;
    frame.style.setProperty('--drag', Math.max(-max, Math.min(max, dx)) + 'px');
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    setPressed(false);
    const frame = event.currentTarget;
    delete frame.dataset.dragging;
    frame.style.removeProperty('--drag');
    const dx = event.clientX - start.x;
    if (event.type === 'pointerup' && start.moved && Math.abs(dx) > Math.min(64, frame.clientWidth * .12)) {
      show(current - Math.sign(dx));
    }
  }

  return <>
    <div className="pattern-cards-wrapper" role="region" aria-roledescription="carousel" aria-label="Design highlights"
      onFocus={e => setKeyboardFocus(e.target.matches(':focus-visible'))}
      onBlur={() => setKeyboardFocus(false)}
      onPointerMove={hover}
      onPointerLeave={() => { leavePreview(); setHovered(false); }}
      onKeyDown={e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        setKeyboardFocus(true);
        show(current + (e.key === 'ArrowLeft' ? -1 : 1));
      }}>
      <div className="sc-reel-header" data-case-motion="title">
        <h3 className="case-study-heading">Design highlights</h3>
        <span>{number(current + 1)} / {number(count)}</span>
      </div>
      <div data-case-motion="visual" className="sc-reel" data-hovered={hovered}>
        <div className="pattern-card" ref={viewport}
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            window.clearTimeout(preview.current?.timer);
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
            setPressed(true);
            drag.current = { x: e.clientX, id: e.pointerId, moved: false };
          }}
          onPointerMove={move} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={e => { if (e.target === e.currentTarget) release(e); }}>
          {patterns.map((pattern, index) => {
            const distance = wrap(index - current);
            const offset = distance > count / 2 ? distance - count : distance;
            return <div key={pattern.title} className="sc-frame" aria-hidden="true"
              data-side={offset < 0 ? 'left' : 'right'}
              data-position={Math.abs(offset) > 2 ? 'off' : Math.abs(offset) === 2 ? 'edge' : offset ? 'side' : 'main'}
              style={{ '--offset': offset } as CSSProperties}>
              <div className="sc-shot" data-focus={pattern.focus}>
                <PortfolioImage src={pattern.imageSrc} alt={pattern.imageAlt} draggable={false}
                  sizes="(max-width:760px) 86vw, 760px"/>
              </div>
            </div>;
          })}
          {[-1, 1].map(step => <button type="button" key={step} className="sc-reel-side"
            aria-label={step < 0 ? 'Previous highlight' : 'Next highlight'}
            data-preview={wrap(current + step)} onClick={() => show(current + step)}/>)}
          <button type="button" className="sc-reel-zoom" aria-label={'Enlarge ' + patterns[current].imageAlt}
            onClick={() => toggleLightbox(true)}><EnlargeIcon/></button>
        </div>
        <div className="sc-reel-index">
          {patterns.map((item, i) => <button key={item.title} type="button" aria-label={item.title} data-preview={i}
            aria-current={current === i ? 'true' : undefined} onClick={() => show(i)}/>)}
        </div>
        <div className="sc-reel-copy" aria-live={running ? 'off' : 'polite'} aria-atomic="true">
          {patterns.map((item, i) => <div key={item.title} aria-hidden={current !== i}>
            <div>
              <h4>{item.title}</h4>
              <div className="pattern-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
            <p>{item.description}</p>
          </div>)}
        </div>
      </div>
    </div>
    <Lightbox isOpen={expanded} images={images} currentIndex={current}
      onClose={() => toggleLightbox(false)} onNext={() => show(current + 1)} onPrev={() => show(current - 1)}
      caption={patterns[current].figcaption} alt={patterns[current].imageAlt}/>
  </>;
}
