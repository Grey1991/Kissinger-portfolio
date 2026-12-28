'use client';

import { useState } from 'react';
import { ArrowRightLeft, ContactRound, Headset } from 'lucide-react';
import { SURFGUARD_FORM_EVIDENCE as form } from '../../data/surfguard-form-evidence';
import { duplicateChoices } from '../../data/surfguard-study';
import { ScreenFigure } from './ScreenFigure';
import { PortfolioImage } from '../ui/PortfolioImage';
import { EnlargeIcon } from '../ui/EnlargeIcon';

const actions = [ContactRound, ArrowRightLeft, Headset];

export function SurfGuardFormDecisions({ onInspect }: {onInspect: (src: string) => void}) {
  const [active, setActive] = useState(0);
  return <div className="surfguard-form-evidence">
    <h3 className="case-study-heading">What if the member already exists?</h3>
    <p className="story-lead">I put the identity check first. Before an administrator spends time completing four steps, they can see possible matches and decide how to proceed.</p>
    <div className="sg-form-pair">
      <ScreenFigure screen={form.entry} onInspect={onInspect}/>
      <ScreenFigure screen={form.exception} onInspect={onInspect}/>
    </div>
    <div className="sg-exception">
      <div>
        <h4>Three ways to resolve a match</h4>
        {duplicateChoices.map(({title, hint}, i) => {
          const Icon = actions[i];
          return <button type="button" key={title} aria-pressed={active === i} aria-controls="sg-match"
            onPointerMove={e => { if (e.pointerType === 'mouse' && active !== i) setActive(i); }}
            onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <Icon size={21} aria-hidden="true"/><span>{title}<small>{hint}</small></span>
          </button>;
        })}
      </div>
      <div id="sg-match">
        <button type="button" aria-label="Enlarge the duplicate member dialog" onClick={() => onInspect(form.exception.src)}>
          <PortfolioImage original src={form.exception.src} alt={form.exception.alt}/>
          <span aria-hidden="true" className="sg-highlight" data-row={active}/>
          <EnlargeIcon/>
        </button>
        <p aria-live="polite">{duplicateChoices[active].detail}</p>
      </div>
    </div>
    <p className="mt-5">Original Figma prototype screens · <a className="study-source" href={form.guide.url} target="_blank" rel="noopener noreferrer">{form.guide.label}</a></p>
  </div>;
}
