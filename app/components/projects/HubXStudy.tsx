import { useState } from 'react';
import { ChevronsLeftRight, Maximize2 } from 'lucide-react';
import { platforms, responsibilities } from '../../data/hubx';
import { PortfolioImage } from '../ui/PortfolioImage';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import '../../styles/hubx.css';
import { HubXValidation, HubXReflection } from './HubXOutcomes';
import { HubXDecisions } from './HubXDecisions';
import { HubXResearch } from './HubXResearch';
import { HubXVisualStyle } from './HubXVisualStyle';

type Heading = { title: string };
type Inspect = Heading & { onInspect: (src: string) => void };

function Roles({ title, onInspect }: Inspect) {
  return <div className="hx-roles">
    <header>
      <h3 className="case-study-heading">{title}</h3>
      <span data-case-motion="copy"><strong>40+</strong> screens designed</span>
    </header>
    <ul className="hx-artifacts">
      {responsibilities.map(item => <li key={item.key} data-case-motion="card">
        <figure>
          <button type="button" onClick={() => onInspect(item.image)} aria-label={'Enlarge ' + item.alt}>
            <span className="hx-detail" data-view={item.key}>
              <PortfolioImage original src={item.image} alt={item.alt} />
            </span>
            <EnlargeIcon />
          </button>
          <figcaption><h4>{item.title}</h4>{item.detail}</figcaption>
        </figure>
      </li>)}
    </ul>
  </div>;
}

function Comparison({ title, onInspect }: Inspect) {
  const [index, select] = useState(0);
  const [split, setSplit] = useState(46);
  const item = platforms[index];
  return <div className="hx-compare">
    <div className="hx-intro">
      <h3 className="case-study-heading">{title}</h3>
      <p data-case-motion="copy">Traders follow prices. Risk teams monitor exposure and trading hours across servers. These two HubX concepts use simulated data.</p>
    </div>
    <div className="hx-split">
      <div data-case-motion="copy">
        <div className="hx-switch" role="group" aria-label="Trading platform">
          {platforms.map(({ name }, i) => <button type="button" key={name} aria-pressed={i === index}
            onClick={() => { select(i); setSplit(46); }}>{name}</button>)}
        </div>
        <div aria-live="polite"><h4>{item.focus}</h4><p>{item.detail}</p></div>
      </div>
      <figure>
        <div className="hx-slider">
          {platforms.map((platform, i) => <div key={platform.name} aria-hidden={i !== index}>
            <PortfolioImage original src={platform.concept} alt={platform.alt} />
            <PortfolioImage original src={platform.terminal} alt={platform.name + ' original trading interface'}
              style={{ clipPath: 'inset(0 ' + (100 - split) + '% 0 0)' }} />
          </div>)}
          <span style={{ left: split + '%' }}><ChevronsLeftRight aria-hidden="true" /></span>
          <input type="range" min={0} max={100} value={split} aria-label={'Compare ' + item.name + ' trading terminal and HubX concept'}
            aria-valuetext={split + '% trading terminal, ' + (100 - split) + '% HubX concept'}
            onChange={event => setSplit(event.currentTarget.valueAsNumber)} />
        </div>
        <figcaption>
          <button type="button" onClick={() => onInspect(item.terminal)}>Before <Maximize2 size={15} /></button>
          <button type="button" onClick={() => onInspect(item.concept)}>After · HubX concept <Maximize2 size={15} /></button>
        </figcaption>
      </figure>
    </div>
  </div>;
}

export function HubXStudy({ id, title, onInspect }: Inspect & { id: string }) {
  switch (id) {
    case 'role': return <Roles title={title} onInspect={onInspect} />;
    case 'context': return <HubXResearch title={title} onInspect={onInspect} />;
    case 'before-after': return <Comparison title={title} onInspect={onInspect} />;
    case 'decisions': return <HubXDecisions title={title} onInspect={onInspect} />;
    case 'visual-style': return <HubXVisualStyle title={title} />;
    case 'requirements': return <HubXValidation title={title} onInspect={onInspect} />;
    case 'reflection': return <HubXReflection title={title} onInspect={onInspect} />;
  }
}
