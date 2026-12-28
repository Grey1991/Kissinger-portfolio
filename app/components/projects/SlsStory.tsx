'use client';

import { SlsResearchPaths } from './SlsResearchPaths';
import { SlsPersonas, SlsHandoff, SlsMemberStudy } from './SlsResearch';
import { SlsProfileSketches, SlsProfileDevelopment } from './SlsProfileSketches';
import { Check } from 'lucide-react';
import { qaChecks } from '../../data/sls-story';

type Inspect = (src: string) => void;

function Research({ onInspect }: { onInspect: Inspect }) {
  return <>
    <h3 className="case-study-heading">What shaped the design?</h3>
    <SlsResearchPaths onInspect={onInspect}/>
    <SlsPersonas onInspect={onInspect}/>
    <SlsHandoff onInspect={onInspect}/>
    <SlsMemberStudy onInspect={onInspect}/>
    <blockquote>How might we keep a pending change visible after the confirmation disappears?</blockquote>
    <SlsProfileSketches onInspect={onInspect}/>
  </>;
}

export function SlsPhaseContent({ id, onInspect }: { id: string; onInspect: Inspect }) {
  if (id === 'hub-research') return <Research onInspect={onInspect}/>;
  if (id === 'hub-development') return <SlsProfileDevelopment onInspect={onInspect}/>;
  return null;
}

export function SlsQuality() {
  return <div className="story-quality">
    <header><span>Release Quality Monitor</span><span>Implementation review</span></header>
    <h4>Review &amp; refine</h4>
    <p>Implementation QA</p>
    <div className="qa-route">{['Review with module users', 'Refine the design', 'Check the build', 'Verify with QA'].map(label => <strong key={label}>{label}</strong>)}</div>
    {qaChecks.map(({ label, value, scenario, check }) => <div className="qa-row" key={label}>
      <span><strong>{label}</strong><small><Check size={14} aria-hidden="true"/>{value}</small></span>
      <span>{scenario}</span><span>{check}</span>
    </div>)}
  </div>;
}
