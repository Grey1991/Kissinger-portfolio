import { PORTFOLIO_NARRATIVES } from '../../../data/remaining-case-narratives';
import { noteScreen } from '../../../data/nootee-study';
import { Detail } from '../DeviceStories';

export function NoteIntroduction({ details }: { details: {myRole?: string; constraints?: string} }) {
  const { title, purpose, question, screen } = PORTFOLIO_NARRATIVES.nootee;
  return <div className="nt-study">
    <div className="nt-intro-layout">
      <div className="device-stories nt-collage" data-case-motion="visual" role="img"
        aria-label="NooTee search, a lecture note, an assignment checklist and a sticky note with four study methods">
        <Detail preview className="nt-card-list" src={noteScreen('Study')} box={[256,315,144,186]}/>
        <Detail preview className="nt-card-note" src={noteScreen('Study')} box={[256,93,144,187]}/>
        <Detail preview className="nt-card-tools" src={screen.src} box={[268,112,319,26]}/>
        <Detail preview className="nt-card-sticky" src={screen.src} box={[273,297,100,100]}/>
        <Detail preview className="nt-card-search" src={noteScreen('Dashboard')} box={[242,22,387,27]}/>
      </div>
      <div>
        <h3 className="case-study-heading">{title}</h3>
        <p className="story-lead">{purpose} {question}</p>
        <p data-case-motion="copy"><strong>Design constraint</strong>{details.constraints}</p>
      </div>
    </div>
  </div>;
}
