'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HandoverDemo } from './projects/SurfComHandover';
import { handoverEvidence, operatorDecisions } from '../data/safetyRailsData';
import { responseSteps, surfScreen } from '../data/surfcom-study';
import { PortfolioImage } from './ui/PortfolioImage';
import { EnlargeIcon } from './ui/EnlargeIcon';
import Lightbox from './Lightbox';
import '../styles/surfcom-testing.css';

interface SafetyRailsProps {
  onLightboxChange?: (isOpen: boolean) => void;
}

function OperatorDecisions({ inspect }: { inspect: (index: number) => void }) {
  return <section className="sc-decisions" aria-labelledby="sc-interrupt">
    <h4 id="sc-interrupt" className="sc-check-title" data-case-motion="title">
      When should SurfCom interrupt the operator?
    </h4>
    <div className="sc-decision-pair">
      {operatorDecisions.map((item, index) => <article key={item.id} data-decision={item.id}>
        <h5 data-case-motion="copy">
          <span>{item.moment}</span>
          <ArrowRight size={18} aria-hidden="true"/>
          {item.action}
        </h5>
        <div data-case-motion="visual">
          <button type="button" className="sc-shot" onClick={() => inspect(index)}
            aria-label={'Enlarge ' + item.caption}>
            <PortfolioImage src={surfScreen(item.workspace)} alt="" sizes="(max-width: 800px) 150vw, 1080px"/>
            <span className="sc-feedback">
              <PortfolioImage original src={item.image} alt={item.caption}/>
            </span>
            <EnlargeIcon/>
          </button>
        </div>
        <p data-case-motion="copy">{item.reason}</p>
      </article>)}
    </div>
  </section>;
}

export default function SafetyRails({ onLightboxChange }: SafetyRailsProps) {
  const [selected, setSelected] = useState(-1);
  const dispatch = responseSteps[responseSteps.length - 1];
  const evidence = [...handoverEvidence, ...operatorDecisions, { image: surfScreen(dispatch.image), caption: dispatch.alt }];
  function inspect(index: number) {
    setSelected(index);
    onLightboxChange?.(index >= 0);
  }
  return <div className="sc-safety">
    <h3 className="case-study-heading">What would you hand over at 15:48?</h3>
    <p data-case-motion="copy">At Bondi Beach, the log showed a dispatch while the banner still showed an acknowledgement. Two operators looking at the same incident could give different answers.</p>
    <div className="sc-proof">
      <div className="sc-pair" data-case-motion="visual">
        {handoverEvidence.map((item, index) => <div key={item.image}>
          <h4><time>{item.time}</time> {item.title}</h4>
          <button type="button" className="sc-shot" data-event={item.id}
            aria-label={'Enlarge ' + item.caption} onClick={() => inspect(index)}>
            <span className="sc-evidence-crop">
              <PortfolioImage original loading="eager" src={item.image} alt={item.caption}/>
            </span>
            <EnlargeIcon/>
          </button>
        </div>)}
      </div>
      <HandoverDemo onInspect={() => inspect(evidence.length - 1)} suspended={selected >= 0}/>
    </div>
    <OperatorDecisions inspect={index => inspect(handoverEvidence.length + index)}/>
    <Lightbox isOpen={selected >= 0} images={evidence.map(item => item.image)}
      currentIndex={Math.max(0, selected)} onClose={() => inspect(-1)}
      onNext={() => setSelected((selected + 1) % evidence.length)}
      onPrev={() => setSelected((selected + evidence.length - 1) % evidence.length)}
      caption={evidence[selected]?.caption} alt={evidence[selected]?.caption}/>
  </div>;
}
