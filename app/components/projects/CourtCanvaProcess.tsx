import { useState } from 'react';
import { courtJourneys, courtLayouts, courtPalette, courtPainPoints, courtType } from '../../data/courtcanva-process';
import { ArrowRight, ChevronDown, Ruler } from 'lucide-react';
import { JourneyMap } from './JourneyMap';
import { PortfolioImage } from '../ui/PortfolioImage';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import '../../styles/courtcanva-process.css';

type Inspect = { onInspect: (src: string) => void };
const art = '/courtcanva/process/';

function Switch({ options, value, select, label }: {
  options: string[]; value: number; select: (index: number) => void; label: string;
}) {
  return <div className="cc-switch" role="group" aria-label={label} data-case-motion="card">
    <span aria-hidden="true" style={{ transform: 'translateX(' + value * 100 + '%)' }}/>
    {options.map((option, index) => <button key={option} type="button" aria-pressed={value === index}
      onClick={() => select(index)}>{option}</button>)}
  </div>;
}

export function CourtJourney({ onInspect }: Inspect) {
  const [version, setVersion] = useState(0);
  const [step, setStep] = useState(2);
  const journey = courtJourneys[version];
  return <div className="cc-map">
    <JourneyMap id="court-journey" label={journey.name + ' court configuration'} onInspect={onInspect}
      selection={{ index: step, select: setStep }} stages={journey.stages} heights={journey.heights}
      controls={<Switch label="Journey version" options={courtJourneys.map(j => j.name)} value={version} select={setVersion}/>}
      description="Switch versions to compare the same task. The curve illustrates where a buyer might hesitate."/>
    <section className="cc-friction" aria-labelledby="cc-issues">
      <h4 data-case-motion="title" id="cc-issues">Pain points from Version 1 testing</h4>
      <ol>{courtPainPoints.map((point,i) => <li data-case-motion="card" key={point.label}>
        <span aria-hidden="true">0{i+1}</span>
        <div><strong>{point.label}</strong><p>{point.detail}</p></div>
      </li>)}</ol>
    </section>
  </div>;
}

function LayoutStudies({ onInspect }: Inspect) {
  const [view, setView] = useState(0);
  return <section className="cc-layouts" aria-labelledby="cc-layouts-title">
    <header>
      <h4 id="cc-layouts-title" data-case-motion="title">Layout studies</h4>
      <Switch label="Layout view" options={['Wireframes', 'UI screens']} value={view} select={setView}/>
    </header>
    <p data-case-motion="copy">I compared two earlier layouts against the same task. Can a buyer adjust the court and check the estimate without losing the plan?</p>
    <div className="cc-variants">
      {courtLayouts.map(item => {
        const frame = art + item.frame + '.svg';
        return <figure key={item.frame}>
          <button type="button" className="cc-screen" onClick={() => onInspect(view ? item.src : frame)}
            aria-label={'Enlarge ' + item.name + (view ? ' screen' : ' wireframe')}>
            <span className="cc-variant">
              <PortfolioImage original src={frame} alt={item.name + ' wireframe'} aria-hidden={!!view}/>
              <PortfolioImage original src={item.preview} alt={item.name + ' interface'} aria-hidden={!view}/>
            </span>
            <EnlargeIcon/>
          </button>
          <figcaption><strong><span>{item.label}</span>{item.name}</strong>{item.note}</figcaption>
        </figure>;
      })}
    </div>
    <div className="cc-contrast" data-case-motion="visual">
      <div><strong>Controls against the canvas</strong><small>Background contrast by layout</small></div>
      {courtLayouts.map(item => <div key={item.frame}>
        <span aria-hidden="true" style={{background: item.canvas}}><i style={{background: item.tool}}/></span>
        <div><small>{item.label} · {item.surface}</small><strong>{item.contrast}∶1</strong></div>
      </div>)}
    </div>
  </section>;
}

function ColourStudy() {
  return <section className="cc-colours" aria-labelledby="cc-colours-title">
    <div data-case-motion="copy">
      <h4 id="cc-colours-title">Rethinking colour for Version 2</h4>
      <p>Version 1 used the same two blues for the interface and the basketball court. Its white tool strip blended into the pale canvas. I wanted buyers to see where to edit, whatever colours they chose for their court.</p>
    </div>
    <div className="cc-palette" data-case-motion="visual">
      <div className="cc-colour-head" aria-hidden="true">
        <span>Interface</span><span>Version 1</span><span>Version 2</span><span>Design decision</span>
      </div>
      <dl>
        {courtPalette.map(({ role, before, after, reason }) => <div key={role}>
          <dt>{role}</dt>
          <dd><span className="sr-only">Version 1 </span><i style={{backgroundColor: before}}/>{before}<ArrowRight size={16} aria-hidden="true"/></dd>
          <dd><span className="sr-only">Version 2 </span><i style={{backgroundColor: after}}/>{after}</dd>
          <dd>{reason}</dd>
        </div>)}
      </dl>
    </div>
    <details className="cc-originals" data-case-motion="card">
      <summary>Version 2 · Typography and tool states <ChevronDown size={18} aria-hidden="true"/></summary>
      <div className="cc-spec">
        <div>
          <h5>Typography <span>Geist Sans · V2 prototype</span></h5>
          <dl className="cc-type">
            {courtType.map(({ sample, size, weight }) => <div key={size}>
              <dt style={{fontSize: size / 16 + 'em', fontWeight: weight}}>{sample}</dt>
              <dd>{size}px · {weight === 700 ? 'Bold' : 'Regular'}</dd>
            </div>)}
          </dl>
        </div>
        <div>
          <h5>Tool states <span>40 × 40 px · 8 px radius</span></h5>
          <ul className="cc-states">
            {['Default', 'Hover', 'Selected'].map(state => <li key={state}>
              <span aria-hidden="true"><Ruler size={20}/>Size</span>{state}
            </li>)}
          </ul>
        </div>
      </div>
    </details>
  </section>;
}

export function CourtProcess({ title, onInspect }: Inspect & { title: string }) {
  return <div className="cc-process">
    <h3 className="case-study-heading">{title}</h3>
    <p className="story-lead">Changing a court’s size changes its cost. I wanted buyers to check both without leaving the editor.</p>
    <div className="cc-explore">
      <figure>
        <h4>Layout sketches</h4>
        <button className="cc-screen" type="button" onClick={() => onInspect(art + 'layout-study.webp')} aria-label="Enlarge reconstructed court sketches">
          <PortfolioImage original src={art + 'layout-study.webp'} alt="Three pencil studies bringing the price closer to the size sliders" width={1774} height={887}/>
          <EnlargeIcon/>
        </button>
      </figure>
      <figure>
        <h4>Editing flow</h4>
        <button className="cc-screen" type="button" onClick={() => onInspect(art + 'flow.svg')} aria-label="Enlarge editing flow">
          <PortfolioImage original src={art + 'flow.svg'} alt="Choose a template, set size and surface, then check the design and cost. If over budget, revise the same court. Otherwise add it to the cart." width={960} height={640}/>
          <EnlargeIcon/>
        </button>
      </figure>
    </div>
    <small data-case-motion="copy">Sketches, flow and wireframes reconstructed from the project screens.</small>
    <LayoutStudies onInspect={onInspect} />
    <ColourStudy/>
  </div>;
}
