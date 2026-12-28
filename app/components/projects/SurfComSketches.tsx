import { useState } from 'react';
import { ArrowUpRight, Play, RotateCcw } from 'lucide-react';
import { dispatchLayouts, sketchNotes, surfScreen, workspaceViews } from '../../data/surfcom-study';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
import '../../styles/surfcom-sketches.css';

type Props = { onInspect: (src: string) => void };
const sheet = surfScreen('dispatch-study-cursive');

export function SurfComSketches({ onInspect }: Props) {
  const [replay, setReplay] = useState(0);
  const [active, setActive] = useState<string>();
  const [running, setRunning] = useState(false);

  function trace(id?: string) {
    setActive(id);
    setReplay(value => value + 1);
    setRunning(true);
  }

  return <div className="sc-sketches">
    <h3 className="case-study-heading">Is the ambulance on its way?</h3>
    <p data-case-motion="copy">An operator is editing the incident location when another message arrives. Can they confirm dispatch without losing their place?</p>
    <div className="sc-trace-row" data-case-motion="copy">
      <span>Three layout studies reconstructed from the prototype</span>
      <button className="sc-trace-all" type="button" onClick={() => trace()}>
        {replay ? <RotateCcw size={16}/> : <Play size={16}/>} {replay ? 'Replay paths' : 'Trace the paths'}
      </button>
    </div>
    <ol>
      {dispatchLayouts.map(option => <li key={option.id} data-case-motion="card" data-version={option.id}>
        <button type="button" className="sc-shot sc-sketch-part" aria-label={'Enlarge layout study · ' + option.title}
          onClick={() => onInspect(sheet)}>
          <PortfolioImage src={sheet} alt={option.alt} sizes="(max-width:560px) 300vw, 1500px"/>
          {running && (!active || active === option.id) &&
            <span className="sc-scan" aria-hidden="true" key={replay} onAnimationEnd={() => setRunning(false)}/>}
          <EnlargeIcon/>
        </button>
        <h4>{option.title}</h4>
        <span className="sc-path">{option.path}</span>
        <p>{option.note}</p>
        <button className="sc-trace-one" type="button" onClick={() => trace(option.id)}>
          <Play size={14} aria-hidden="true"/>Trace path {option.id}
        </button>
      </li>)}
    </ol>
    <div className="sc-recap" data-case-motion="visual">
      {workspaceViews.map(view => <div key={view.image}>
        <span>{view.stage}</span>
        <h4>{view.title}</h4>
        <button type="button" className="sc-shot" data-view={view.image} onClick={() => onInspect(surfScreen(view.image))}
          aria-label={'Enlarge ' + view.title}>
          <PortfolioImage src={surfScreen(view.image)} alt={view.alt} sizes="(max-width:760px) 90vw, 520px"/>
          <EnlargeIcon/>
        </button>
        <p>{view.note}</p>
      </div>)}
    </div>
    <div className="sc-sketch-links" data-case-motion="copy">
      <button type="button" onClick={() => onInspect(surfScreen('incident-wireframes'))}>Workflow sketches <ArrowUpRight size={16}/></button>
      {sketchNotes.map(note => <button type="button" key={note.image} onClick={() => onInspect(surfScreen(note.image))} title={note.copy}>
        {note.title} <ArrowUpRight size={16}/>
      </button>)}
    </div>
  </div>;
}
