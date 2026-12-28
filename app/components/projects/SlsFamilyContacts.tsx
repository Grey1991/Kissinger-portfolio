import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { contactExamples, familyContactScreen } from '../../data/sls-research';
import { PortfolioImage } from '../ui/PortfolioImage';

export function SlsFamilyContacts({ onInspect }: { onInspect: (src: string) => void }) {
  const [shared, setShared] = useState(true);

  return <div className="family-contacts">
    <div className="family-rule">
      <strong>What gets shared?</strong>
      <p>After selecting Yes, the primary member chooses what to copy for each person. One checkbox copies the emergency contact’s name, relationship, phone numbers and address together. Guardian details stay separate.</p>
      <p>Members waiting for family group approval or for approval of a probationary club membership can’t be selected. Update becomes available after the first selection.</p>
    </div>
    <figure>
      <figcaption>
        <strong>Family join form</strong>
        <button type="button" onClick={() => onInspect(familyContactScreen)}>
          Full form <Maximize2 size={14} aria-hidden="true"/>
        </button>
      </figcaption>
      <div className="contact-switch" role="group" aria-label="Compare the two contacts">
        <button type="button" aria-pressed={shared} onClick={() => setShared(true)}>Matching details</button>
        <button type="button" aria-pressed={!shared} onClick={() => setShared(false)}>Different fields</button>
      </div>
      {contactExamples.map(({role, top, fields}) => <div className="contact-row" key={role}>
        <span>{role}</span>
        <div>{fields.map((field, i) =>
          <span key={field} data-match={shared === (field !== 'Relationship' && field !== 'Email')}>
            <PortfolioImage original src={familyContactScreen} width={2766} height={2439} alt={field}
              style={{left: `${-(52 + 234.5 * i) / 191 * 100}%`, top: `${-top / 57 * 100}%`}}/>
          </span>
        )}</div>
      </div>)}
      <p aria-live="polite">{shared
        ? 'In this child’s join form, the first name, last name and mobile number match. The two roles can have different phone numbers.'
        : 'The emergency contact gives their relationship to the child. The guardian provides an email address to receive copies of messages sent to the child.'}</p>
    </figure>
  </div>;
}
