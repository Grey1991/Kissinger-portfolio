'use client';

import { useState } from 'react';
import { researchInputs as hubInputs } from '../../data/sls-research';
import { PortfolioImage } from '../ui/PortfolioImage';
import { SlsTapDemo } from './SlsTapDemo';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { ResearchSketch } from './ResearchSketch';

const paths = ['M100 0C100 50 300 12 300 71', 'M300 0V71', 'M500 0C500 50 300 12 300 71'];

function Connections({ active }: { active: number }) {
  return <div className="research-links" aria-hidden="true">
    <svg viewBox="0 0 600 72" preserveAspectRatio="none" fill="none">
      {paths.map((d, i) => <g key={d} data-lit={active === i}>
        <path d={d} vectorEffect="non-scaling-stroke" />
        <path d={d} vectorEffect="non-scaling-stroke" />
      </g>)}
    </svg>
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
      <path d="m2 2 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>;
}

type ResearchInput = {
  title: string; source: string; cadence: string; text: string;
  module: string; stage: string; decision: string; reason: string;
  file: string; src: string; alt: string;
} & ({ crop: { x: number; y: number; width: number } } | { details: string });

export function SlsResearchPaths({ onInspect, researchInputs = hubInputs }: {
  onInspect: (src: string) => void;
  researchInputs?: readonly [ResearchInput, ResearchInput, ResearchInput];
}) {
  const [active, setActive] = useState(0);
  const [hoverRun, setHoverRun] = useState(0);
  return <section className="research-plan" aria-label="Research and review">
    {researchInputs.map(({ title, source, cadence, text }, i) =>
      <div className="research-source" key={title} data-lit={active === i}>
        <button type="button" aria-pressed={active === i} aria-controls="research-decision"
          onPointerEnter={e => {
            if (e.pointerType !== 'mouse') return;
            if (active === i && 'details' in researchInputs[i]) setHoverRun(run => run + 1);
            setActive(i);
          }}
          onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setActive(i); }}
          onClick={() => setActive(i)}>
          <ResearchSketch index={i} />
          <span>{title}<small>{cadence}</small></span>
        </button>
        <p><strong>{source} · {cadence}</strong>{text}</p>
      </div>)}
    <Connections active={active}/>
    <div className="research-outcome" id="research-decision" aria-live="polite" aria-atomic="true">
      {researchInputs.map(({file, src, module, stage, decision, reason, alt, ...preview}, i) =>
        <article key={file} aria-hidden={i !== active} inert={i !== active}>
          <div>
            <span>{module} <b>·</b> {stage}</span>
            <h4>{decision}</h4>
            <p>{reason}</p>
          </div>
          {'details' in preview
            ? <SlsTapDemo key={String(i === active)} autoPlayRun={i === active ? hoverRun : null}
                list={src} details={preview.details} onInspect={onInspect}/>
            : <button type="button" onClick={() => onInspect(src)} aria-label={`View full screen · ${file}`}>
                <PortfolioImage original src={src} alt={alt} style={{
                  width: `${100 * 620 / preview.crop.width}%`,
                  left: `${-100 * preview.crop.x / preview.crop.width}%`,
                  top: `${-235 * preview.crop.y / preview.crop.width}%`,
                }}/>
                <EnlargeIcon/>
              </button>}
        </article>)}
    </div>
  </section>;
}
