'use client';

import { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { conceptFrames, desktopProfile, historyScreen, profileScreen, profileSketches } from '../../data/sls-research';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
import { SlsDesignFrame } from './SlsDesignFrame';
import { SlsProfileEdit } from './SlsProfileEdit';
import { SlsProfileUpdate } from './SlsProfileUpdate';
import { SlsProfileFlow } from './SlsProfileFlow';

type Props = { onInspect: (src: string) => void };

export function SlsProfileSketches({ onInspect }: Props) {
  return <section className="ux-study sketch-study" aria-labelledby="hub-sketches">
    <h4 id="hub-sketches">Low-fi exploration</h4>
    <p>Two reconstructed sketches for showing a pending change on desktop and mobile.</p>
    <div className="sketch-pages">
      {profileSketches.map(({ image, title, idea, alt }) => <figure key={title}>
        <button type="button" onClick={() => onInspect(image)} aria-label={`Enlarge ${title}. ${alt}`}>
          <PortfolioImage original src={image} alt={alt} width={1448} height={1086}/>
          <EnlargeIcon/>
        </button>
        <figcaption><strong>{title}</strong>{idea}</figcaption>
      </figure>)}
    </div>
  </section>;
}

function Iterations({ onInspect }: Props) {
  const [returning, setReturning] = useState(false);
  return <section className="profile-iterations" aria-labelledby="hub-iterations">
    <div className="sketch-controls">
      <h4 id="hub-iterations">Iterations</h4>
      <button type="button" onClick={() => setReturning(!returning)} aria-controls="hub-compare">
        <RotateCcw size={16} aria-hidden="true"/>{returning ? 'Replay submission' : 'Simulate a return visit'}
      </button>
    </div>
    <p className="sketch-result" aria-live="polite"><strong>{returning ? 'Back on My Details' : 'Just after submission'}</strong>
      {returning
        ? 'On return, the receipt in A is gone. In B, the member can still see who needs to act and follow the request.'
        : 'Both sketches acknowledge the edit. Try coming back to the page to compare what remains.'}
    </p>
    <div className="mono-pair" id="hub-compare">
      {conceptFrames.map(({name, text}, i) => {
        const screen = i === 1 ? 'b' : returning ? 'a-return' : 'a';
        return <div key={name} className="iteration-row">
          <div className="mono-caption">
            <span>{i ? 'B' : 'A'}</span>
            <h5>{name}</h5>
            <p>{text}</p>
          </div>
          <SlsDesignFrame screen={screen} name={name} onInspect={onInspect}/>
          <SlsDesignFrame screen={screen} name={name} mobile onInspect={onInspect}/>
        </div>;
      })}
    </div>
  </section>;
}

function FinalScreens({ onInspect }: Props) {
  return <section className="profile-finished" aria-labelledby="hub-final-screens">
    <h4 id="hub-final-screens">Final screens · Profile changes</h4>
    <SlsProfileEdit onInspect={onInspect}/>
    <SlsProfileUpdate onInspect={onInspect}/>
    <h5 className="profile-stage"><span>03</span>Return while approval is pending</h5>
    <p>When a blue field changes, My Details keeps the last approved value after the confirmation disappears. The notice links to the pending request. All blue fields stay locked until the club approves the request in SurfGuard or the member cancels it in History.</p>
    <button className="pending-edit-link" type="button" onClick={() => onInspect('/slshub/my-details-pending.png')}>
      See which fields are locked during review <ArrowUpRight size={16} aria-hidden="true"/>
    </button>
    <div className="profile-spread">
      <figure className="profile-desktop">
        <figcaption>View · Desktop</figcaption>
        <button type="button" onClick={() => onInspect(desktopProfile)} aria-label="Enlarge the full desktop profile">
          <PortfolioImage original src={desktopProfile} alt="Desktop member details with a pending request notice above the four-column form" width={6048} height={4796}/>
          <EnlargeIcon/>
        </button>
      </figure>
      <figure className="profile-mobile">
        <figcaption>View · Mobile</figcaption>
        <button type="button" className="sketch-final" onClick={() => onInspect(profileScreen)} aria-label="Enlarge the full mobile profile">
          <PortfolioImage original src={profileScreen} alt="My Details with a pending request link above the member record" width={1280} height={5860}/>
          <EnlargeIcon/>
        </button>
      </figure>
      <figure className="profile-history">
        <figcaption>
          <h5 className="profile-stage"><span>04</span>Check request history</h5>
          <p>Members can follow the link to check the status, see who processed a request and find available actions, such as cancelling a pending request.</p>
        </figcaption>
        <button type="button" onClick={() => onInspect(historyScreen)} aria-label="Enlarge the full request history">
          <PortfolioImage original src={historyScreen} alt="Request history with the club, date, status and processing information" width={2762} height={1638}/>
          <EnlargeIcon/>
        </button>
      </figure>
    </div>
  </section>;
}

export function SlsProfileDevelopment({ onInspect }: Props) {
  return <div className="profile-process">
    <h3 className="case-study-heading">Flows &amp; wireframes</h3>
    <p className="story-lead">A member can update a preferred name and a first name on the same form. Only the first name needs club approval. How can the form explain that difference before and after the member saves?</p>
    <SlsProfileFlow onInspect={onInspect}/>
    <Iterations onInspect={onInspect}/>
    <FinalScreens onInspect={onInspect}/>
  </div>;
}
