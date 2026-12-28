import type { NoteView } from '../../../data/nootee-screens';
import { noteScreen } from '../../../data/nootee-study';
import { LaptopDisplay } from './NoteLaptop';
import { MobileScreen } from './MobileScreen';

function PhoneStatusBar() {
  return <div className="nt-system-bar" aria-hidden="true">
    <span>9:41</span>
    <i className="nt-island"/>
    <span className="nt-indicators">
      <svg viewBox="0 0 20 14" fill="currentColor">
        {[5,8,11,14].map((height,i)=><rect key={i} x={i*5} y={14-height} width="3.6" height={height} rx="1"/>)}
      </svg>
      <svg viewBox="0 0 20 15" fill="currentColor">
        <path d="M0 4.1a14.2 14.2 0 0 1 20 0l-2.1 2.2a11.3 11.3 0 0 0-15.8 0ZM3.5 7.7a9.3 9.3 0 0 1 13 0l-2.1 2.2a6.4 6.4 0 0 0-8.8 0ZM7 11.4a4.3 4.3 0 0 1 6 0l-3 3.2Z"/>
      </svg>
      <svg viewBox="0 0 30 14" fill="currentColor">
        <rect x=".7" y=".7" width="25.7" height="12.6" rx="3.7" fill="none" stroke="currentColor" strokeWidth="1.35" opacity=".54"/>
        <rect x="2.6" y="2.6" width="19" height="8.8" rx="2"/>
        <path d="M28 4.6a2.6 2.6 0 0 1 0 4.8Z" opacity=".62"/>
      </svg>
    </span>
  </div>;
}

export function NoteDisplay({ view, laptop = false, foldersOpen }: { view: NoteView; laptop?: boolean; foldersOpen?: boolean }) {
  if (laptop) return <LaptopDisplay src={noteScreen(view.src)} name={view.name}/>;
  return <div className="nt-glass" data-view={view.name}>
    <PhoneStatusBar/>
    <div className="nt-display-content">
      <MobileScreen view={view} foldersOpen={foldersOpen}/>
    </div>
    <span className="nt-home-indicator"/>
  </div>;
}
