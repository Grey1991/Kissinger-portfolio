import { Maximize2, Quote } from 'lucide-react';
import { greyJourney, surveyGroups, type StudyData, type InspectNote } from '../../data/nootee-study';
import { researchSheets, surveySheets, type ResearchSheet } from '../../data/nootee-research';
import { PortfolioImage } from '../ui/PortfolioImage';
import { ResearchStream } from './nootee/ResearchStream';
import '../../styles/nootee-research.css';

type Props = { data: StudyData; inspect: InspectNote };

function Documents({ sheets, inspect, survey = false }: {
  sheets: ResearchSheet[]; inspect: InspectNote; survey?: boolean;
}) {
  return <ResearchStream kind={survey ? 'survey' : 'records'} title={survey ? 'Survey results' : 'Research boards'}>
    {copy => sheets.map(({ label, src, detail, rating }) =>
      <button type="button" key={src} tabIndex={copy ? -1 : 0} onClick={() => inspect(src)}
        className="nt-sheet" data-response={!!rating} aria-label={`Enlarge ${label} · ${detail}`}>
        <span className="nt-paper">
          <PortfolioImage original={survey} alt="" sizes="400px" loading="eager" draggable={false}
            src={survey ? '/nootee/previews/survey/' + src.slice(src.lastIndexOf('/')+1).replace(/\.png$/, '.webp') : src}/>
        </span>
        <span className="nt-sheet-title">
          <strong>{label}</strong>
          {rating ? <span className="nt-rating">Review frequency
            <span aria-hidden="true">{[1,2,3,4,5].map(n=><i key={n} data-filled={n <= rating}/>)}</span>
            {rating}/5
          </span> : <span>{detail}</span>}
          <Maximize2 size={13} aria-hidden="true"/>
        </span>
      </button>)}
  </ResearchStream>;
}

function Survey({data, inspect}: Props) {
  return <div id="survey">
    <div className="nt-survey" data-case-motion="visual">
      <h4>Note-taking habits by purpose</h4>
      <div className="nt-groups">
        {surveyGroups.map(({label, count, icon:Icon, handwriting, issue}) =>
          <article className="nt-finding" key={label}>
            <div><strong><Icon size={18}/>{label}</strong><b>{count} / 16</b></div>
            <div className="nt-split" aria-hidden="true">
              <i style={{width: handwriting / count * 100 + '%'}}/>
            </div>
            <div className="nt-methods"><span>Handwriting · {handwriting}</span><span>Typing · {count-handwriting}</span></div>
            <p>{issue}</p>
          </article>)}
      </div>
    </div>
    <Documents sheets={surveySheets(data)} inspect={inspect} survey/>
    <div id="observations" className="nt-observations" data-case-motion="copy">
      <p><strong>10</strong>aged 25–34</p>
      <p><strong>9</strong>worked full time</p>
      <p><strong>6</strong>took notes a few times a week</p>
      <p><strong>8</strong>rated review frequency 3 out of 5</p>
    </div>
  </div>;
}

function Interview({data}: Pick<Props,'data'>) {
  const messages = data.interview.messages.filter(m => m.type !== 'system');
  return <div className="nt-research" id="interview">
    <div className="nt-interview" data-case-motion="card">
      <Quote size={29} aria-hidden="true"/>
      <blockquote>{messages.find(m => m.text.startsWith('I often have trouble'))?.text}</blockquote>
      <div className="nt-person">
        <span><PortfolioImage src={data['personas-journey'].images[0].src} alt="" sizes="220px"/></span>
        <div><strong>Grey Wu</strong><br/>Developer · 13 Dec 2021</div>
      </div>
    </div>
    <ResearchStream kind="conversation" title="Interview with Grey">
      {() => messages.map((m,i) =>
        <p key={i} data-speaker={m.type}>
          <strong>{m.type === 'sent' ? 'Kissinger' : 'Grey'}</strong>{m.text}
        </p>)}
    </ResearchStream>
  </div>;
}

export function NooteeResearch(props: Props) {
  return <div className="nt-study">
    <h3 className="case-study-heading">What happens after you jot it down?</h3>
    <p className="story-lead" id="product-users">I surveyed 16 people aged 19–54, including students, office workers and homemakers. Then I asked Grey, a developer, how he finds a note when he needs it again.</p>
    <Survey {...props}/>
    <Interview data={props.data}/>
  </div>;
}

export function NooteeJourney({data, inspect}: Props) {
  return <div className="nt-study">
    <h3 className="case-study-heading">Grey’s journey</h3>
    <p className="story-lead">Grey jots down the basics in a meeting and fills in the details later. I mapped where that rhythm breaks.</p>
    <div className="nt-journey" data-case-motion="visual">
      <svg aria-hidden="true" viewBox="0 0 1000 60" preserveAspectRatio="none">
        <path pathLength="1" d="M100 17 C180 17 220 48 300 48 S420 31 500 31 H700 C780 31 820 8 900 8"/>
      </svg>
      {greyJourney.map(({name,icon:Icon,pain,need,mood,face:Face,y}) => <article key={name}>
        <h4><Icon size={20}/>{name}</h4>
        <span className="nt-emotion" style={{top:y + 35}} data-mood={mood}>
          <Face size={21} aria-hidden="true"/>{mood}
        </span>
        <p>{pain}</p><strong>{need}</strong>
      </article>)}
    </div>
    <Documents sheets={researchSheets(data)} inspect={inspect}/>
  </div>;
}
