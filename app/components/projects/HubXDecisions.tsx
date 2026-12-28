import { useRef, useState } from 'react';
import { ChevronDown, Maximize2 } from 'lucide-react';
import { featuredScreen, supportingScreens, workflows, type Workflow } from '../../data/hubx';
import { HubXDetail } from './HubXDetail';
import { PortfolioImage } from '../ui/PortfolioImage';
import { EnlargeIcon } from '../ui/EnlargeIcon';

type Inspect = { onInspect: (src: string) => void };

function WorkflowExample({ flow, number, onInspect }: Inspect & { flow: Workflow; number: number }) {
  const [step, setStep] = useState(() => flow.screens.indexOf(featuredScreen(flow)));
  const start = useRef<{ x: number; y: number } | null>(null);
  const { file, alt } = flow.screens[step];
  const src = '/hubx/range/' + file + '.png';

  return <article className="hx-split hx-example">
    <div data-case-motion="card">
      <span className="hx-priority">0{number} · {flow.title}</span>
      <h4>{flow.headline}</h4>
      <div aria-live="polite" aria-atomic="true">
        <div className="hx-rationale">
          {flow.screens.map(screen => <p key={screen.file} aria-hidden={screen.file !== file}>{screen.decision}</p>)}
        </div>
      </div>
    </div>
    <figure>
      <div className="hx-frame"
        onTouchStart={({ touches }) => {
          start.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current) return;
          const dx = changedTouches[0].clientX - start.current.x;
          const dy = changedTouches[0].clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) {
            setStep(i => Math.max(0, Math.min(flow.screens.length - 1, i - Math.sign(dx))));
          }
        }}>
        <button type="button" aria-label={'Enlarge ' + alt} onClick={() => onInspect(src)} data-frame={file}>
          <PortfolioImage key={src} original width={2562} height={1532} src={src} alt={alt} />
          <EnlargeIcon />
        </button>
        <HubXDetail key={file} screen={flow.screens[step]} src={src} />
      </div>
      <figcaption>
        <div className="hx-switch" role="group" aria-label={flow.title + ' screens'}>
          {flow.screens.map(({ label: name }, i) => <button type="button" key={name} aria-pressed={i === step}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setStep(i); }}
            onFocus={() => setStep(i)} onClick={() => setStep(i)}>{name}</button>)}
        </div>
      </figcaption>
    </figure>
  </article>;
}

export function HubXDecisions({ title, onInspect }: Inspect & { title: string }) {
  return <div className="hx-range">
    <div className="hx-intro">
      <h3 className="case-study-heading">{title}</h3>
      <p data-case-motion="copy">Where could I save operators a step, and where was an extra check worth their time?</p>
    </div>
    {workflows.map((flow, i) => <WorkflowExample key={flow.title} flow={flow} number={i + 1} onInspect={onInspect} />)}
    <details className="hx-support" data-case-motion="copy">
      <summary>Additional screens &amp; concepts <ChevronDown size={17} aria-hidden="true" /></summary>
      {supportingScreens.map(group => <div key={group.folder}>
        <h4>{group.title}</h4>
        <div>{group.screens.map(([name, file]) =>
          <button type="button" key={file} onClick={() => onInspect(group.folder + file + '.png')}>
            {name} <Maximize2 size={13} aria-hidden="true" />
          </button>
        )}</div>
      </div>)}
    </details>
  </div>;
}
