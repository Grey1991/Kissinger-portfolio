'use client';

import { useState } from 'react';
import { ClipboardList, Eye, ListChecks } from 'lucide-react';
import { PortfolioImage } from './ui/PortfolioImage';
import { EnlargeIcon } from './ui/EnlargeIcon';
import Lightbox from './Lightbox';
import { surfGoals } from '../data/surfcom-evidence';

const symbols = [ClipboardList, Eye, ListChecks];
const labels = ['Research notes', 'Prototype'];

export default function GoalsInteractive({ onLightboxChange }: { onLightboxChange?: (isOpen: boolean) => void }) {
  const [selection, setSelection] = useState({ goal: -1, side: 0 });
  const active = surfGoals[selection.goal];
  const switchSide = () => setSelection(prev => ({...prev, side: 1 - prev.side}));
  function inspect(goal: number, side: number) {
    setSelection({ goal, side });
    onLightboxChange?.(goal !== -1);
  }

  return <div className="sc-goals">
    <h3 className="case-study-heading">What needs to stay visible?</h3>
    <p>I separated the information needed during a call from the details an operator can add later.</p>
    <div className="sc-goal-list">
      {surfGoals.map((goal, index) => {
        const Icon = symbols[index];
        return <article key={goal.title} className="goal-card">
          <button type="button" className="sc-shot" aria-label={'Compare notes and prototype · ' + goal.title} onClick={() => inspect(index, 1)}>
            <PortfolioImage src={goal.wireframeImage} alt={goal.title + ' · research notes'} sizes="(max-width:760px) 90vw, 390px"/>
            <PortfolioImage src={goal.uiImage} alt={goal.title + ' · interface'} sizes="(max-width:760px) 90vw, 390px"/>
            <EnlargeIcon/>
          </button>
          <div className="sc-goal-links">
            {labels.map((label, side) => <button type="button" key={label} aria-label={label + ' · ' + goal.title} onClick={() => inspect(index, side)}>{label}</button>)}
          </div>
          <h4><Icon size={21} aria-hidden="true"/>{goal.title}</h4>
          <p>{goal.description}</p>
        </article>;
      })}
    </div>
    {active && <Lightbox isOpen images={[active.wireframeImage, active.uiImage]} currentIndex={selection.side}
      onClose={() => inspect(-1, 0)} onNext={switchSide} onPrev={switchSide} alt={active.title}
      caption={labels[selection.side] + ' · ' + active.title}/>}
  </div>;
}
