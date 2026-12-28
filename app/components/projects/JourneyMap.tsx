'use client';

import { useState, type ReactNode } from 'react';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';

const defaultHeights = [46, 28, 103, 57, 26] as const;
const smiles = ['M-6 3q6 7 12 0', 'M-6 3q6 7 12 0', 'M-6 3q6 7 12 0', 'M-6 3q6 6 12 0', 'M-6 3q6 9 12 0'];

type Excerpt = {
  title: string; imageWidth: number; imageHeight: number; x: number; y: number; width: number; height: number;
  focusX: number; focusWidth: number;
};

type Stage = {
  stage: string; short: string; feeling: string; screen: string; preview?: string; action: string;
  response: string; alt: string; guide?: string;
} & ({ crop: readonly [number, number, number]; excerpt?: never } | { excerpt: Excerpt; crop?: never });

function FlowExcerpt({ stage, excerpt, hidden }: { stage: Stage; excerpt: Excerpt; hidden: boolean }) {
  const { x, y, width, height, focusX, focusWidth, title } = excerpt;
  return <span className="journey-excerpt" aria-hidden={hidden}>
    <span>{title}</span>
    <svg viewBox={`${x} ${y} ${width} ${height}`} role="img" aria-label={stage.alt}>
      <image href={stage.screen} width={excerpt.imageWidth} height={excerpt.imageHeight}/>
      <rect x={focusX} y={y + 12} width={focusWidth} height={height - 24} rx="13"
        fill="#f3b777" fillOpacity=".28" stroke="currentColor" strokeWidth="2.5"/>
    </svg>
  </span>;
}

export function JourneyMap({ onInspect, stages, description, label, id = 'hub-journey', controls, selection, heights = defaultHeights, captions = stages }: {
  id?: string;
  controls?: ReactNode;
  heights?: readonly [number, number, number, number, number];
  selection?: { index: number; select: (index: number) => void };
  onInspect: (src: string) => void;
  stages: readonly [Stage, Stage, Stage, Stage, Stage];
  captions?: readonly Stage[];
  description: ReactNode; label: string;
}) {
  const [localIndex, setLocalIndex] = useState(2);
  const active = selection?.index ?? localIndex;
  const setActive = selection?.select ?? setLocalIndex;
  const [a,b,c,d,e] = heights;
  const curve = `M100 ${a}C167 ${a} 240 ${b} 300 ${b}S435 ${c} 500 ${c} 632 ${d} 700 ${d} 829 ${e} 900 ${e}`;
  const current = stages[active];
  return <section className="ux-study" aria-labelledby={id}>
    <h4 id={id}>User journey map</h4>
    {controls}
    <p>{description}</p>
    <div className="member-journey">
      <div className="journey-stages" role="group" aria-label={label}>
        <span className="journey-highlight" aria-hidden="true" style={{transform: `translateX(${active * 100}%)`}}/>
        <svg className="journey-line" viewBox="0 0 1000 132" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d={curve} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
        </svg>
        {stages.map(({stage, short, feeling, screen}, i) =>
          <button type="button" key={i} aria-pressed={i === active} aria-controls="journey-preview"
            aria-label={`${i+1}. ${stage}, ${feeling}`}
            onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(i); }}
            onFocus={() => setActive(i)}
            onClick={e => {
              setActive(i);
              if (e.detail === 0 || (e.nativeEvent as PointerEvent).pointerType === 'mouse') onInspect(screen);
            }}>
            <span className="step-title"><small>0{i+1}</small><strong>{stage}</strong><b>{short}</b></span>
            <span className="mood-track">
              <svg viewBox="-20 -20 40 40" style={{top:`${100 * heights[i] / 132}%`}} stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" aria-hidden="true">
                <circle cx="0" cy="0" r="18" fill={heights[i] >= 80 ?'#f9c1a0':'#fbe0a2'}/>
                <path d="M-6-5v2M6-5v2" strokeWidth="2.6"/><path d={heights[i] >= 80 ? 'M-6 7q6-7 12 0' : smiles[i]}/>
              </svg>
            </span>
            <span className="step-feeling">{feeling}</span>
          </button>)}
      </div>
      <div className="journey-preview" id="journey-preview">
        <div aria-live="polite" aria-atomic="true">
          {captions.map(item =>
            <div key={item.stage} aria-hidden={current !== item}>
              <small>{item.stage} · {item.feeling}</small>
              <h5>{item.action}</h5>
              <p>{item.response}{item.guide && <> <a href={item.guide} target="_blank" rel="noopener noreferrer"
                tabIndex={current === item ? 0 : -1} aria-label={'SLS Hub guide for ' + item.stage + ' (opens in a new tab)'}>Hub guide ↗</a></>}</p>
            </div>)}
        </div>
        <button type="button" onClick={() => onInspect(current.screen)} aria-label={`Enlarge ${current.stage}. ${current.alt}`}>
          {stages.map((stage, i) => {
            if (stage.excerpt) return <FlowExcerpt key={stage.stage} stage={stage} excerpt={stage.excerpt} hidden={active !== i}/>;
            const [x,y,w] = stage.crop;
            return <PortfolioImage key={stage.stage} src={stage.preview ?? stage.screen} alt={stage.alt} original aria-hidden={active !== i}
              style={{width:`${1512/w*100}%`, left:`${-x/w*100}%`, top:`${-y/w*225}%`}}/>;
          })}
          <EnlargeIcon/>
        </button>
      </div>
    </div>
  </section>;
}

