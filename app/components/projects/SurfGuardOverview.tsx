import { useState } from 'react';
import { Award, Building2, CalendarDays, ChartColumn, ContactRound, Database, Maximize2, Settings2, ShieldCheck, Waves } from 'lucide-react';
import { SURFGUARD_FORM_EVIDENCE as form } from '../../data/surfguard-form-evidence';
import { SlsRolePortrait } from './SlsRolePortrait';

const taskIcons = {
  members: ContactRound, education: Award, patrols: CalendarDays, club: Building2,
  reports: ChartColumn, nippers: Waves, admin: ShieldCheck, maintenance: Settings2, absamp: Database,
};

type Overview = {
  title: string;
  context: string;
  contribution: string;
  role: string;
  tasks: { icon: keyof typeof taskIcons; label: string; detail: string }[];
};

type Props = { section: Overview; onInspect: (src: string) => void };

export function SurfGuardOverview({ section, onInspect }: Props) {
  const [active, setActive] = useState(0);
  return <div className="sg-overview">
    <div>
      <h3 className="case-study-heading">{section.title}</h3>
      <p>{section.context}</p>
      <p>{section.contribution}</p>
    </div>
    <figure>
      <figcaption>
        <SlsRolePortrait role="admin"/>
        <span>{section.role}<small>Access varies by role.</small></span>
        <button type="button" onClick={() => onInspect(form.context.src)} aria-label="Enlarge the original SurfGuard menu">
          <Maximize2 size={15} aria-hidden="true"/>View menu
        </button>
      </figcaption>
      <div className="sg-modules" role="group" aria-label="SurfGuard modules">
        {section.tasks.map(({ icon, label }, i) => {
          const Icon = taskIcons[icon];
          return <button key={icon} type="button" aria-pressed={i === active} aria-controls="sg-module-detail"
            onPointerMove={e => { if (e.pointerType === 'mouse' && active !== i) setActive(i); }}
            onClick={() => setActive(i)} onFocus={() => setActive(i)}>
            <Icon size={19} strokeWidth={1.7} aria-hidden="true"/>{label}
          </button>;
        })}
      </div>
      <div id="sg-module-detail" aria-live="polite">
        <span key={active}>{section.tasks[active].detail}</span>
      </div>
    </figure>
  </div>;
}
