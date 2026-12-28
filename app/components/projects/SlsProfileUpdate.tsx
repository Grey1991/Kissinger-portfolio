import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { editProfile, profileDialogs, profileResults } from '../../data/sls-research';
import { PortfolioImage } from '../ui/PortfolioImage';
import { SlsFamilyContacts } from './SlsFamilyContacts';
import { EnlargeIcon } from '../ui/EnlargeIcon';

type Props = { onInspect: (src: string) => void };
type Result = keyof typeof profileResults;

function ConditionalDialog({ dialog, onInspect }: Props & { dialog: typeof profileDialogs[number] }) {
  const [index, setIndex] = useState(0);
  const { title, note, examples } = dialog;
  const current = examples[index];

  return <figure>
    <figcaption><strong>{title}</strong><p>{note}</p></figcaption>
    <div role="group" aria-label={title} className="prompt-choices">
      {examples.map(({ label }, i) => <button type="button" key={label}
        aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>)}
    </div>
    <button type="button" className="prompt-image" data-prompt={current.label} onClick={() => onInspect(current.src)}
      aria-label={`Enlarge ${title} · ${current.label}`}>
      <PortfolioImage original key={current.src} src={current.src} alt={`${title} · ${current.label}`}/>
      <EnlargeIcon/>
    </button>
  </figure>;
}

export function SlsProfileUpdate({ onInspect }: Props) {
  const [direct, setDirect] = useState(true);
  const [blue, setBlue] = useState(true);
  const [preview, setPreview] = useState<{ result: Result; replay: number }>({ result: 'both', replay: 0 });
  const [editing, setEditing] = useState(false);
  const { src, title, note } = editing ? {
    src: editProfile,
    title: direct || blue ? 'Ready to update' : 'Choose a field',
    note: direct || blue ? 'Select Update to see how My Details responds to this change.' : 'Select Preferred Name, First Name or both to try the flow.',
  } : profileResults[preview.result];
  const show = (result: Result) => {
    setEditing(false);
    setPreview(previous => ({ result, replay: previous.replay + 1 }));
  };

  return <div className="profile-update">
    <h5 className="profile-stage"><span>02</span>What happens after Update?</h5>
    <p>I separated what changed immediately from what the club still needs to approve. Try one field or both to see the confirmation a member receives.</p>
    <div className="update-demo">
      <form onChange={() => setEditing(true)} onSubmit={event => {
        event.preventDefault();
        if (direct || blue) show(direct && blue ? 'both' : direct ? 'direct' : 'blue');
      }}>
        <fieldset>
          <legend>Fields to change</legend>
          <label>
            <input type="checkbox" checked={direct} onChange={e => setDirect(e.target.checked)}/>
            <span>Preferred Name<small>Standard field · updates immediately</small></span>
          </label>
          <label>
            <input type="checkbox" checked={blue} onChange={e => setBlue(e.target.checked)}/>
            <span>First Name<small>Blue field · needs club approval</small></span>
          </label>
        </fieldset>
        <div className="update-actions">
          <button className="run-update" type="submit" aria-controls="profile-result" disabled={!direct && !blue}>
            Update <ArrowRight size={16} aria-hidden="true"/>
          </button>
          <button type="button" className="update-failure" aria-controls="profile-result"
            disabled={!direct && !blue} onClick={() => show('error')}>View failed update</button>
        </div>
      </form>
      <figure id="profile-result" aria-live="polite" aria-atomic="true">
        <button type="button" className="result-image" data-result={editing ? 'edit' : preview.result} onClick={() => onInspect(src)}
          aria-label={`Enlarge the full My Details screen · ${title}`}>
          <PortfolioImage key={editing ? 'edit' : preview.replay} original src={src} alt={title}/>
          <EnlargeIcon/>
        </button>
        <figcaption><strong>{title}</strong><p>{note}</p></figcaption>
      </figure>
    </div>
    <div className="update-prompts">
      {profileDialogs.map(dialog => <ConditionalDialog key={dialog.title} dialog={dialog} onInspect={onInspect}/>)}
    </div>
    <SlsFamilyContacts onInspect={onInspect}/>
  </div>;
}
