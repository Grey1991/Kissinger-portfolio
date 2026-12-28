import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Hand, FileUser, List, Play, RotateCcw, Square } from 'lucide-react';
import { PortfolioImage } from '../ui/PortfolioImage';
import { SlsSwipeHand } from './SlsSwipeHand';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import '../../styles/sls-tap-demo.css';

type Props = { autoPlayRun: number | null; list: string; details: string; onInspect: (src: string) => void };
type Mode = 'Before' | 'After';
type Step = 'ready' | 'scroll' | 'tap' | 'glide' | 'accident' | 'stayed' | 'view';
type Scene = { mode: Mode; step: Step };

// Both runs reach the same second card. Only the new interaction lets the swipe continue.
const swipe = (mode: Mode) => [
  { mode, step: 'scroll', duration: 1650 },
  { mode, step: 'tap', duration: 480 },
] as const;
const playback = [
  ...swipe('Before'),
  { mode: 'Before', step: 'accident', duration: 1800 },
  ...swipe('After'),
  { mode: 'After', step: 'glide', duration: 1250 },
] as const;
const hints = {
  ready: 'Try tapping outside the eye',
  scroll: 'Swiping through results…',
  tap: 'A stray tap on the card',
  glide: 'The list keeps scrolling',
  accident: 'Opened by mistake',
  stayed: 'Still in the list. Try the eye.',
  view: 'Opened with View',
};

export function SlsTapDemo({ autoPlayRun, list, details, onInspect }: Props) {
  const card = useRef<HTMLButtonElement>(null);
  const eye = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const [lastResult, setLastResult] = useState(false);
  const [scene, setScene] = useState<Scene>({ mode: 'Before', step: 'ready' });
  const [frame, setFrame] = useState<number | null>(null);
  const playing = frame !== null;
  const { mode, step } = playing ? playback[frame] : scene;
  const opened = step === 'accident' || step === 'view';

  const result = playing ? (step === 'scroll' ? 1 : 2) : (lastResult ? 3 : 1);

  function show(nextMode: Mode, nextStep: Step = 'ready', atEnd = false) {
    setLastResult(atEnd);
    setFrame(null);
    setScene({ mode: nextMode, step: nextStep });
  }

  function returnToList() {
    show(mode, 'ready', lastResult);
    const target = step === 'view' ? eye : card;
    requestAnimationFrame(() => target.current?.focus({ preventScroll: true }));
  }

  useEffect(() => {
    if (opened && !playing) back.current?.focus({ preventScroll: true });
  }, [opened, playing]);

  useEffect(() => {
    if (autoPlayRun === null || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Let the panel fade in first. Re-entering mid-swipe keeps the current frame.
    const start = window.setTimeout(() => setFrame(current => current ?? 0), 180);
    return () => window.clearTimeout(start);
  }, [autoPlayRun]);

  useEffect(() => {
    if (frame === null) return;
    const timer = window.setTimeout(() => {
      if (frame + 1 < playback.length) setFrame(frame + 1);
      else show('After', 'stayed', true);
    }, playback[frame].duration);
    return () => window.clearTimeout(timer);
  }, [frame]);

  return <section className="tap-demo" aria-label="Find User interaction demo" data-mode={mode} data-step={step} data-playing={playing}>
    <div className="tap-tools">
      <div role="group" aria-label="Compare mobile interactions">
        {(['Before', 'After'] as const).map(option =>
          <button key={option} type="button" aria-pressed={mode === option} onClick={() => show(option)}>{option}</button>
        )}
      </div>
      <button type="button" className="tap-play" onClick={() => playing ? show(mode) : setFrame(0)}>
        {playing ? <Square/> : step === 'ready' ? <Play/> : <RotateCcw/>}
        {playing ? 'Stop' : step === 'ready' ? 'Play' : 'Replay'}
      </button>
      <button type="button" className="tap-expand" aria-label={opened ? 'Enlarge user details' : 'Enlarge Find User results'}
        onClick={() => {
          if (playing) show(mode, opened ? step : 'ready');
          onInspect(opened ? details : list);
        }}><EnlargeIcon/></button>
    </div>
    <div className="tap-window" data-result={result}>
      <div className="tap-progress" aria-hidden="true">
        {opened ? <><FileUser/>User details</> : <>
          <List/>Result {result} of 3
          <span>{[1, 2, 3].map(n => <i key={n} data-current={n === result}/>)}</span>
        </>}
      </div>
      <div className="tap-phone">
        <div key={mode} className="tap-list" inert={opened}>
          <div className="tap-track">
            <PortfolioImage original loading="eager" width={712} height={2054} src={list} alt="" draggable={false}/>
            <button type="button" ref={card} className="tap-card" aria-label="Tap the result card away from View"
              onClick={() => show(mode, mode === 'Before' ? 'accident' : 'stayed', result === 3)}/>
            <button type="button" ref={eye} className="tap-eye" aria-label="View user details"
              onClick={() => show(mode, 'view', result === 3)}/>
          </div>
          <div className="tap-header"><PortfolioImage original loading="eager" width={712} height={2054} src={list} alt="" draggable={false}/></div>
        </div>
        <button type="button" className="tap-record" disabled={!opened} aria-hidden={!opened}
          ref={back} onClick={returnToList} aria-label="Back to Find User">
          <PortfolioImage original loading="eager" width={640} height={2102} src={details} alt="" draggable={false}/>
        </button>
      </div>
      <SlsSwipeHand/>
    </div>
    <div className="tap-caption" role="status">
      {opened ? <button type="button" onClick={returnToList}><ArrowLeft/> Back</button>
        : step === 'stayed' ? <Check/> : <Hand/>}
      {hints[step]}
    </div>
  </section>;
}
