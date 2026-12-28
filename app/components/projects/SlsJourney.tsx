'use client';

import { useState } from 'react';
import { Maximize2, PanelsTopLeft, ScanLine } from 'lucide-react';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
import { SlsWorkflows } from './SlsWorkflows';
import { awardVariants, hubSteps, hubScreen } from '../../data/sls-story';

function Wireframe({ step }: { step: number }) {
  return <svg className="hub-wire" viewBox="0 0 224 164" fill="none" stroke="currentColor" aria-hidden="true">
    <rect x="1" y="1" width="222" height="162" rx="8" fill="#fff" />
    <path d="M1 22H223M11 12h27m119 0h12m7 0h12m7 0h12" strokeWidth="2" />
    <text x="12" y="41">{['Submit a form', 'National Medal Clasp', 'Process forms'][step]}</text>
    {step === 0 && <>
      <circle cx="16" cy="56" r="4" fill="currentColor"/><path d="M24 56h25m17 0h44"/><circle cx="59" cy="56" r="4"/>
      {['Club', 'Applicant', 'Form'].map((label,i) => <g key={label} transform={`translate(12 ${66+i*22})`}>
        <rect width="200" height="17" rx="3"/><text x="6" y="12">{label}</text><path d="m186 7 3 3 3-3"/>
      </g>)}
      <rect x="12" y="132" width="200" height="21" rx="3" fill="var(--surface)"/><text x="18" y="146">Eligibility guidance</text>
    </>}
    {step === 1 && <>
      <path d="M12 52H212M12 67H212M12 59h46m12 0h54m48 0h30"/>
      <rect x="12" y="75" width="200" height="35" rx="3" strokeDasharray="4 3"/>
      <path d="M49 99V86m-5 5 5-5 5 5"/><text x="66" y="96">Upload evidence</text>
      <rect x="12" y="118" width="9" height="9"/><text x="28" y="126">Declaration</text>
      <rect x="153" y="134" width="59" height="20" fill="currentColor" rx="4"/><text x="166" y="148" style={{fill:'#fff'}}>Submit</text>
    </>}
    {step === 2 && <>
      <rect x="12" y="50" width="76" height="17" rx="3"/><text x="18" y="62">Status</text><path d="m74 57 3 3 3-3"/>
      <rect x="99" y="53" width="10" height="10"/><path d="m100 56 4 4 5-8"/><text x="114" y="62">Require my approval</text>
      {['Waiting','Approved','Waiting','Unsuccessful'].map((status,i) => <g key={i} transform={`translate(12 ${75+i*20})`}>
        <path d="M0 0H200M2 10h37m9 0h30m97 0h20"/>
        <rect x="85" y="3" width="81" height="15" rx="7" fill={i===0?'var(--latte)':'white'}/><text x="125" textAnchor="middle" y="14">{status}</text>
      </g>)}
    </>}
  </svg>;
}

type Props = { onInspect: (src: string) => void; onNavigate: (id: string) => void };

export function SlsJourney({ onInspect, onNavigate }: Props) {
  const [finished, setFinished] = useState(true);
  return <div className="award-study">
    <h3 className="case-study-heading">From eligibility to club review.</h3>
    <p className="story-lead">I put eligibility checks before document uploads so members can see which rules apply before they gather evidence. After submission, the same application appears in the club’s review queue.</p>
    <section className="award-flow" aria-labelledby="award-flow-title">
      <header>
        <h4 id="award-flow-title">National Medal Clasp</h4>
        <div role="group" aria-label="Application view">
          <button type="button" aria-pressed={!finished} onClick={() => setFinished(false)}>
            <ScanLine size={16} aria-hidden="true"/>Wireframes
          </button>
          <button type="button" aria-pressed={finished} onClick={() => setFinished(true)}>
            <PanelsTopLeft size={16} aria-hidden="true"/>Final screens
          </button>
        </div>
      </header>
      <ol>
        {hubSteps.map(({ label, role, file, caption, alt }, i) => <li key={file}>
          <div className="award-role"><span>0{i + 1}</span>{role}</div>
          <h5>{label}</h5>
          <button type="button" className="award-preview" onClick={() => onInspect(hubScreen(file))} aria-label={`Enlarge final screen for ${label}, ${role}`}>
            <span className="award-art" data-finished={finished}>
              <Wireframe step={i}/>
              <PortfolioImage src={hubScreen(file)} alt={alt} sizes="(max-width: 740px) 92vw, 350px" />
            </span>
            <EnlargeIcon/>
          </button>
          <p>{caption}</p>
        </li>)}
      </ol>
      {!finished && <small>Wireframes reconstructed from the final designs. Select a preview to open the full product screen.</small>}
    </section>
    <section className="award-variants" aria-labelledby="award-variants-title">
      <h4 id="award-variants-title">How the evidence changes by award</h4>
      <div>
        {awardVariants.map(({ label, file, caption }) => <button key={file} type="button" onClick={() => onInspect(hubScreen(file))} aria-label={`Enlarge ${label}`}>
          <span className="award-sample">
            <PortfolioImage src={hubScreen(file)} alt="" sizes="(max-width: 560px) 110px, 160px" />
          </span>
          <span><strong>{label} <Maximize2 size={14} aria-hidden="true"/></strong>{caption}</span>
        </button>)}
      </div>
    </section>
    <SlsWorkflows onInspect={onInspect} onNavigate={onNavigate}/>
  </div>;
}
