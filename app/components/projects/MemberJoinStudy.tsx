'use client';

import { useState } from 'react';
import { JoinComparisons } from './JoinComparisons';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import { joinJourneys, journeyCaptions, joinFrames, joinMaps, joinPeople, joinSketch } from '../../data/member-join-study';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
export { JoinSelection as JoinCheckout } from './JoinSelection';
import { JourneyMap } from './JourneyMap';
import { SlsRolePortrait } from './SlsRolePortrait';

type Inspect = { onInspect: (src: string) => void };

function Persona({ person }: { person: typeof joinPeople[number] }) {
  const [flipped, setFlipped] = useState(false);
  return <div className="mj-person" data-case-motion="card" data-role={person.role}>
    <button type="button" aria-pressed={flipped} aria-label={person.name + ' · ' + person.focus + ' · show design choices'}
      aria-describedby={'mj-' + person.role + (flipped ? '-path' : '-need')}
      onPointerEnter={e => { if (e.pointerType === 'mouse') setFlipped(true); }}
      onPointerLeave={e => { if (e.pointerType === 'mouse') setFlipped(false); }}
      onBlur={() => setFlipped(false)}
      onClick={e => { if (!e.detail || (e.nativeEvent as PointerEvent).pointerType !== 'mouse') setFlipped(v => !v); }}>
      <span id={'mj-' + person.role + '-need'} className="mj-face" aria-hidden={flipped}>
        <span className="mj-art"><SlsRolePortrait role={person.role}/></span>
        <small>{person.name}</small>
        <strong>{person.question}</strong>
        <span>{person.decision}</span>
      </span>
      <span id={'mj-' + person.role + '-path'} className="mj-face mj-back" aria-hidden={!flipped}>
        <strong>{person.focus}</strong>
        <span>{person.context}</span>
        {person.path.map((step, i) => <span className="mj-step" key={step}><small>0{i+1}</small>{step}</span>)}
      </span>
      <RotateCw size={16} aria-hidden="true"/>
    </button>
  </div>;
}

export function JoinResearch({ onInspect, onNavigate }: Inspect & { onNavigate: (id: string) => void }) {
  return <>
    <h3 className="case-study-heading">Keeping choices in view</h3>
    <JoinComparisons onInspect={onInspect} onNavigate={onNavigate}/>
    <div className="mj-people">
      {joinPeople.map(person => <Persona key={person.role} person={person} />)}
    </div>
  </>;
}

export function JoinJourney({ onInspect }: Inspect) {
  const [route, setRoute] = useState(0);
  const [step, setStep] = useState<number>(joinJourneys[0].initial);
  const journey = joinJourneys[route];
  const controls = <div className="mj-routes" style={{ gridTemplateColumns: `repeat(${joinJourneys.length}, minmax(0, 1fr))` }} role="group" aria-label="Membership journey" data-case-motion="card">
    <span aria-hidden="true" style={{width: `calc((100% - 8px) / ${joinJourneys.length})`, transform: `translateX(${route * 100}%)`}}/>
    {joinJourneys.map(({name, initial}, i) => <button type="button" key={name}
      aria-pressed={route === i} aria-controls="journey-preview"
      onClick={() => {
        if (route === i) return;
        setRoute(i);
        setStep(initial);
      }}>{name}</button>)}
  </div>;

  return <>
    <JourneyMap id="mj-journey" stages={journey.stages} onInspect={onInspect}
      label={journey.name + ' membership journey'} captions={journeyCaptions}
      description={joinJourneys.map(({ name, description }, i) =>
        <span key={name} aria-hidden={route !== i}>{description}</span>)}
      controls={controls} heights={journey.heights} selection={{index: step, select: setStep}}/>
  </>;
}

function choose(index: number, set: (i: number) => void) {
  return {
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') set(index); },
    onFocus: () => set(index),
    onClick: () => set(index),
  };
}

export function JoinProcess({ onInspect }: Inspect) {
  const [active, setActive] = useState(1);
  const flow = joinMaps[active];
  return <>
    <h3 className="case-study-heading">Designing Your Selection</h3>
    <p className="story-lead">I kept the summary on the right so parents could check earlier choices while filling in the next step on the left.</p>
    <div className="mj-process">
      <figure>
        <h4>Sketch exploration</h4>
        <div className="mj-paper">
          <PortfolioImage original src={joinSketch} width={1536} height={1024} draggable={false}
            alt="Two form steps share a fixed sidebar. A detail sketch shows the family, club, fees and a $20 cap bringing the total to $22." />
        </div>
        <figcaption>Reconstructed sketch · Adding a $20 club cap updates the total from $2 to $22.</figcaption>
      </figure>
      <figure>
        <div role="group" aria-label="Original flow diagrams" className="mj-map-options">
          {joinMaps.map(({label},i) => <button key={label} type="button" aria-pressed={active === i}
            {...choose(i,setActive)}>{label}</button>)}
        </div>
        <button className="mj-map" type="button" onClick={() => onInspect(flow.src)} aria-label={'Enlarge ' + flow.label + ' flow'}>
          {joinMaps.map(({label,src},i) => <PortfolioImage key={label} src={src} original alt={label + ' flow diagram'} aria-hidden={i !== active}/>)}
          <EnlargeIcon/>
        </button>
        <figcaption aria-live="polite">{flow.note}</figcaption>
      </figure>
    </div>
    <h4 className="mj-sub" data-case-motion="title">Low-fi wireframes <small>Reconstructed from the designs</small></h4>
    <div className="mj-wires">
      {joinFrames.map(({title,wire,src,note}, i) => <figure key={title}>
        <div><PortfolioImage original src={wire} alt={title + ' desktop wireframe'} width={520} height={352} draggable={false}/></div>
        <figcaption>
          <strong><small>0{i+1}</small>{title}</strong>
          {note}
          <button type="button" onClick={() => onInspect(src)} aria-label={'View final screen · ' + title}>View final screen <ArrowUpRight size={15}/></button>
        </figcaption>
      </figure>)}
    </div>
  </>;
}

type Gallery = { title: string; images: { src: string; caption: string }[] };

export function JoinScreens({ section, onInspect }: Inspect & { section: Gallery }) {
  return <details className="mj-archive">
    <summary data-case-motion="card">{section.title}<span>{section.images.length} screens</span></summary>
    <div className="mj-gallery">
      {section.images.map(({ src, caption }) => (
        <button key={src} data-case-motion="visual" type="button" onClick={() => onInspect(src)}
          aria-label={'Enlarge ' + caption}>
          <span className="mj-thumbnail"><PortfolioImage src={src} alt="" sizes="(max-width:600px) 48vw, 280px" /></span>
          <EnlargeIcon />
          {caption}
        </button>
      ))}
    </div>
  </details>;
}
