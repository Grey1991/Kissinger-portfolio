import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, History, Pause, Play, RotateCcw } from 'lucide-react';
import { handoverSteps as steps } from '../../data/surfcom-study';
import { IncidentPreview } from './SurfComIncidentPreview';
import '../../styles/surfcom-handover.css';

type Props = { suspended: boolean; onInspect: () => void };
const last = steps.length - 1;

// Leave room for the shared scroll entrance and for each crop to retract
// before changing the underlying incident.
const durations = { intro: 2100, wide: 620, detail: 2600, retract: 710 };
type Playback = {
  step: number;
  phase: keyof typeof durations | 'rest';
  mode: 'auto' | 'single' | 'paused';
};
const start: Playback = { step: 0, phase: 'intro', mode: 'auto' };

function advance(current: Playback): Playback {
  if (current.phase === 'retract') {
    if (current.mode === 'single' || current.step === last) {
      return { ...current, mode: 'paused', phase: 'rest' };
    }
    return { ...current, step: current.step + 1, phase: 'wide' };
  }
  return { ...current, phase: current.phase === 'detail' ? 'retract' : 'detail' };
}

// Overlap the alternatives so the next section stays still as text wraps.
function StableCopy({ options, value }: { options: string[]; value: string }) {
  return <p className="sc-fix-copy">{options.map(text =>
    <span key={text} aria-hidden={text !== value}>{text}</span>
  )}</p>;
}

export function HandoverDemo({ suspended, onInspect }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const [playback, setPlayback] = useState<Playback>({ ...start, mode: 'paused' });
  const { step, phase, mode } = playback;
  const [inView, setInView] = useState(false);
  const playing = mode === 'auto';
  const running = mode !== 'paused' && inView && !suspended;
  const replay = step === last && !playing && phase === 'rest';

  function togglePlayback() {
    if (replay) setPlayback(start);
    else if (playing) setPlayback({ ...playback, mode: 'paused' });
    else if (phase === 'rest') setPlayback({ step: step + 1, phase: 'wide', mode: 'auto' });
    else setPlayback({ ...playback, mode: 'auto' });
  }

  // Both readouts derive from the same confirmed event. A late delivery
  // changes the log but cannot replace a more recent confirmation.
  const confirmed = steps.slice(0, step + 1).reduce(
    (latest, event) => event.time > latest.time ? event : latest
  );
  const dispatched = confirmed === steps[1];
  const Control = replay ? RotateCcw : playing ? Pause : Play;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPlayback(motion.matches ? { step: last, mode: 'paused', phase: 'rest' } : start);
    };
    let visible = false;
    const update = () => setInView(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .45;
      update();
    }, { threshold: .45 });
    observer.observe(panel.current!);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', update);
    sync();
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (!running || phase === 'rest') return;
    const timer = window.setTimeout(() => setPlayback(advance), durations[phase]);
    return () => window.clearTimeout(timer);
  }, [running, phase, step]);

  return <div className="sc-proposal" ref={panel} data-case-motion="visual">
    <div className="sc-fix-heading">
      <div>
        <span>Proposed interaction</span>
        <h4>Pin the latest confirmed event</h4>
      </div>
      <button type="button" onClick={togglePlayback}>
        <Control size={15} aria-hidden="true"/>{replay ? 'Replay' : playing ? 'Pause' : 'Play'}
      </button>
    </div>
    <div className="sc-fix-demo">
      <div role="group" aria-label="Replay the incident" className="sc-fix-steps">
        {steps.map((event, index) => <button type="button" key={event.label}
          aria-pressed={index === step} onClick={() => setPlayback({ step: index, mode: 'single', phase: 'wide' })}>
          <time>{event.time}</time>
          {event.label}
        </button>)}
      </div>
      <IncidentPreview event={confirmed} dispatched={dispatched} late={step === last}
        zoom={phase === 'detail'} onToggle={() => setPlayback({
          step, mode: playing ? 'auto' : 'single', phase: phase === 'detail' ? 'retract' : 'detail',
        })}/>
      <div className="sc-fix-summary" aria-live={running ? 'off' : 'polite'} aria-atomic="true">
        <span>Shift handover · {confirmed.time}</span>
        <StableCopy options={[steps[0].summary, steps[1].summary]} value={confirmed.summary}/>
      </div>
    </div>
    <div className="sc-fix-note">
      <History size={18} aria-hidden="true"/>
      <StableCopy options={steps.map(event => event.reason)} value={steps[step].reason}/>
      <button type="button" onClick={onInspect}>View dispatch message <ArrowUpRight size={16} aria-hidden="true"/></button>
    </div>
  </div>;
}
