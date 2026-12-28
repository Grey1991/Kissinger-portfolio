import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { approvalFields, editFrame, editProfile } from '../../data/sls-research';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';

type Props = { onInspect: (src: string) => void };

const { width, height, scale } = editFrame;

function FieldDetail({ crop: [x,y,w,h] }: { crop: readonly [number, number, number, number] }) {
  return <span className="edit-crop" style={{aspectRatio: `${w} / ${h}`, maxWidth: w}}>
    <PortfolioImage original src={editProfile} alt="" width={width * scale} height={height * scale}
      style={{width: `${width/w*100}%`, left: `${-x/w*100}%`, top: `${-y/h*100}%`}}/>
  </span>;
}

export function SlsProfileEdit({ onInspect }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const openForm = () => onInspect(editProfile);

  return <div className="profile-edit">
    <h5 className="profile-stage"><span>01</span>Edit My Details</h5>
    <p>I used blue labels and outlines to show which changes the club needs to approve. Members can see the rule beside the field before they select Update.</p>
    <div className="edit-layout">
      <button type="button" className="edit-original" onClick={openForm} aria-label="Enlarge the full My Details edit form">
        <PortfolioImage original src={editProfile} width={width * scale} height={height * scale}
          alt="Desktop edit form with blue fields in Member Details, Medical Details and Guardian Information, and Cancel and Update at the bottom"/>
        {approvalFields.map(({label, crop: [x,y,w,h]}, index) =>
          <span key={label} className="edit-region" aria-hidden="true" data-active={index === active}
            style={{left: `${x/width*100}%`, top: `${y/height*100}%`, width: `${w/width*100}%`, height: `${h/height*100}%`}}/>)}
        <EnlargeIcon/>
      </button>
      <div className="edit-examples">
        {approvalFields.map(({ label, description, details }, index) => (
          <button type="button" key={label} onClick={openForm}
            onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(index)} onBlur={() => setActive(null)}>
            <strong>{label}<Maximize2 size={14} aria-hidden="true"/></strong>
            <span>{description}</span>
            <span className="edit-fields">
              {details.map(region => <FieldDetail key={region.join('-')} crop={region}/>)}
            </span>
            <span className="sr-only">Open the full edit form</span>
          </button>
        ))}
      </div>
    </div>
  </div>;
}
