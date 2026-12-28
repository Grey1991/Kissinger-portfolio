'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { responseSteps, surfScreen } from '../data/surfcom-study';
import { PortfolioImage } from './ui/PortfolioImage';
import { EnlargeIcon } from './ui/EnlargeIcon';
import '../styles/surfcom.css';
import '../styles/surfcom-evidence.css';

const last = responseSteps.length - 1;

export function IncidentScenario({ onInspect }: { onInspect: (src: string) => void }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const step = responseSteps[index];

  function select(next: number) {
    setPlaying(false);
    setIndex(next);
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setIndex(index + 1);
      if (index + 1 === last) setPlaying(false);
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) setPlaying(false);
    });
    if (panel.current) observer.observe(panel.current);
    const pauseOnHide = () => { if (document.hidden) setPlaying(false); };
    document.addEventListener('visibilitychange', pauseOnHide);
    return () => {
      document.removeEventListener('visibilitychange', pauseOnHide);
      observer.disconnect();
    };
  }, []);

  const Control = playing ? Pause : index === last ? RotateCcw : Play;
  return <div className="sc-scenario">
    <h3 className="case-study-heading">Incident response scenario</h3>
    <div className="sc-player" data-case-motion="visual" ref={panel}>
      <header>
        <div><strong>Bondi Beach</strong> <span>Example incident · #L230215003</span></div>
        <button className="sc-play" type="button" onClick={() => {
          if (index === last) setIndex(0);
          setPlaying(!playing);
        }}><Control size={16} aria-hidden="true"/>{playing ? 'Pause' : index === last ? 'Replay' : index ? 'Resume' : 'Play scenario'}</button>
      </header>
      <div className="sc-track" role="group" aria-label="Response timeline" style={{'--step': index} as React.CSSProperties}>
        {responseSteps.map(({ label, time, icon: Icon }, i) =>
          <button key={label} type="button" aria-pressed={index === i} data-past={index > i}
            onClick={() => select(i)} onKeyDown={e => {
              const next = e.key === 'ArrowLeft' ? i - 1 : e.key === 'ArrowRight' ? i + 1 : undefined;
              if (next == null || next < 0 || next > last) return;
              e.preventDefault();
              select(next);
              e.currentTarget.parentElement?.querySelectorAll('button')[next].focus();
            }}>
            <span><Icon size={21} aria-hidden="true"/></span>{label}<time>{time}</time>
          </button>)}
      </div>
      <div className="sc-stage">
        <div className="sc-events" aria-live="polite" aria-atomic="true">
          {responseSteps.map((step, i) => <div className="sc-event" key={step.frame} aria-hidden={i !== index}>
            <span>{step.route}</span>
            <h4>{step.title}</h4>
            <p>{step.detail}</p>
            <p>{step.decision}</p>
          </div>)}
        </div>
        <button type="button" className="sc-shot sc-crop" aria-label={'Enlarge original design · ' + step.alt}
          onClick={() => { setPlaying(false); onInspect(surfScreen(step.image)); }}>
          {responseSteps.map(({ frame, image, alt }, i) =>
            <span key={frame} data-frame={frame} aria-hidden={index !== i}>
              <PortfolioImage original src={surfScreen(image)} alt={alt}/>
            </span>)}
          <EnlargeIcon/>
        </button>
      </div>
      <footer>
        <div><span>Incident status</span><strong>{step.state}</strong></div>
        <div>
          <button type="button" disabled={!index} aria-label="Previous event" onClick={() => select(index - 1)}><ChevronLeft size={19}/></button>
          <span>{index + 1} / {responseSteps.length}</span>
          <button type="button" disabled={index === last} aria-label="Next event" onClick={() => select(index + 1)}><ChevronRight size={19}/></button>
        </div>
      </footer>
    </div>
  </div>;
}
