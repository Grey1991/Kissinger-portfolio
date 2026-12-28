import { SlsDesignFrame } from './SlsDesignFrame';
import { profileFrames } from '../../data/sls-research';

function DecisionTree() {
  return <svg className="approval-tree" viewBox="0 0 360 225" fill="none" role="img" aria-labelledby="approval-title approval-desc">
    <title id="approval-title">Three outcomes after Update</title>
    <desc id="approval-desc">Standard edits save immediately. Blue fields go to the club. A mixed edit does both.</desc>
    <g stroke="var(--story-copy)" strokeWidth="1.2" className="route-connectors">
      <path d="M180 39V56H10V191M10 81H25M10 136H25M10 191H25"/>
      <path d="M153 81H186M153 136H186M153 191H186" strokeDasharray="3 3"/>
    </g>
    <path fill="var(--story-copy)" d="M183 77l6 4-6 4ZM183 132l6 4-6 4ZM183 187l6 4-6 4Z"/>
    <g stroke="var(--toast)" fill="white">
      <rect x="106" y="3" width="148" height="36" rx="18"/>
      {[61,116,171].map(y => <g key={y}>
        <rect x="25" y={y} width="128" height="40" rx="6"/>
        <rect x="190" y={y} width="168" height="40" rx="6" fill="var(--latte)"/>
      </g>)}
    </g>
    <g textAnchor="middle">
      <text x="180" y="26">Select Update</text>
      <text x="89" y="86">Standard only</text><text x="274" y="86">Details updated</text>
      <text x="89" y="141">Blue only</text><text x="274" y="141">Request submitted</text>
      <text x="89" y="196">Both types</text><text x="274" y="196">Update + request</text>
    </g>
  </svg>;
}

export function SlsProfileFlow({ onInspect }: { onInspect: (src: string) => void }) {
  return <div className="profile-blueprint">
    <figure className="profile-decision">
      <DecisionTree/>
      <figcaption>
        <h5>Which edits need club approval?</h5>
        <p>I marked fields that need review in blue while members edit. If they change one, the profile keeps the last approved value and links to the pending request.</p>
        <small>Successful updates · My Details</small>
      </figcaption>
    </figure>
    <h5>Basic wireframes</h5>
    <p>For edits that need approval, the desktop notice spans all four columns. On mobile, it sits above the first field so members see it before scrolling.</p>
    <ol className="frame-canvas">
      {profileFrames.map(({ screen, label, goal }, i) => <li key={screen}>
        <SlsDesignFrame name={label} screen={screen} onInspect={onInspect}/>
        <div className="frame-detail">
          <SlsDesignFrame name={label} screen={screen} mobile onInspect={onInspect}/>
          <div><small>0{i + 1}</small><strong>{label}</strong><p>{goal}</p></div>
        </div>
      </li>)}
    </ol>
  </div>;
}
