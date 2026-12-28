'use client';

import { useState } from 'react';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import { joinPreparation, selectionStages } from '../../data/member-join-study';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';

type Inspect = { onInspect: (src: string) => void };

export function JoinSelection({ onInspect }: Inspect) {
  const [active, setActive] = useState(0);
  const current = selectionStages[active];
  const receipt = active === selectionStages.length - 1;

  return <section className="mj-selection" id="mj-selection" aria-labelledby="mj-selection-title">
    <h3 className="case-study-heading" id="mj-selection-title" data-case-motion="title">Your Selection in action</h3>
    <p data-case-motion="copy">Follow one family from their first saved details to the receipt. Amounts are examples from the prototype.</p>
    <button className="mj-prep" type="button" data-case-motion="card" onClick={() => onInspect(joinPreparation)}>
      <Clock3 size={19} aria-hidden="true"/>
      <strong>Before you start</strong>
      <span>Five steps · Estimated time under 10 minutes · Have personal, emergency contact and payment details ready</span>
      <ArrowUpRight size={16} aria-hidden="true"/>
    </button>
    <div className="mj-selection-body">
      <div className="mj-checkpoints" role="group" aria-label="Family join form progress" data-case-motion="card">
        {selectionStages.map(({label, short, marker}, index) =>
          <button key={label} type="button" aria-label={label + ' · ' + marker} aria-pressed={active === index}
            aria-controls="mj-selection-example"
            onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(index); }}
            onFocus={() => setActive(index)} onClick={() => setActive(index)}>
            <span>{label}</span><b>{short}</b><small>{marker}</small>
          </button>)}
      </div>
      <div className="mj-example" id="mj-selection-example" data-case-motion="visual" data-receipt={receipt} data-extended={current.detail[4] / current.detail[3] > 2}>
        <div className="mj-explanation">
          <div aria-live="polite" aria-atomic="true">
            {selectionStages.map(stage => <div key={stage.label} aria-hidden={current !== stage}>
              <h5>{stage.question}</h5>
              <p>{stage.note}</p>
            </div>)}
          </div>
          <button className="mj-context" type="button" onClick={() => onInspect(current.src)}
            aria-label={'Enlarge full screen · ' + current.label}>
            {selectionStages.map(stage => <PortfolioImage key={stage.src} src={stage.src} original
              alt={stage.label + ' in the family application'} aria-hidden={stage !== current}/>)}
            <span>View full screen <ArrowUpRight size={15}/></span>
          </button>
        </div>
        <button className="mj-detail" type="button" onClick={() => onInspect(current.src)}
          aria-label={'Inspect ' + (receipt ? 'payment receipt' : 'Your Selection at ' + current.label)}>
          {selectionStages.map(({src, label, detail: [width, x, y, span, height]}, index) =>
            <span className="mj-detail-window" key={label} aria-hidden={index !== active}
              style={{aspectRatio: span + ' / ' + height}}>
              <PortfolioImage src={src} original alt={label + ' · ' + selectionStages[index].marker}
                style={{ width: 100 * width / span + '%', left: -100 * x / span + '%', top: -100 * y / height + '%' }}/>
            </span>)}
          <EnlargeIcon/>
        </button>
      </div>
    </div>
  </section>;
}
