'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronRight, Heart, Info, Maximize2, MessageCircle, MousePointerClick, Cloud as Thought } from 'lucide-react';
import { JourneyMap } from './JourneyMap';
import { SlsTaskIcon } from './SlsTaskIcon';
import { awardHandoff, empathy, historyScreen, personaGroups, personas, profileJourney } from '../../data/sls-research';
import { hubScreen } from '../../data/sls-story';
import { SlsRolePortrait } from './SlsRolePortrait';

type Props = { onInspect: (src: string) => void };

type Persona = typeof personas[number];
type PersonaNote = number | 'context';

function PersonaCard({ person, onInspect }: Props & { person: Persona }) {
  const { id, contextLabel, summary, tasks, context, goal, friction, need, screen, link, example } = person;
  const [active, setActive] = useState<PersonaNote | null>(null);
  const article = useRef<HTMLElement>(null);
  const open = active !== null;
  const panelId = `persona-${id}-note`;
  const speaking = typeof active === 'number';

  useEffect(() => {
    if (!open) return;
    // Dismiss this note before the parent dialog handles Escape on document capture.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      setActive(null);
    };
    const dismiss = (event: PointerEvent) => {
      if (!article.current?.contains(event.target as Node)) setActive(null);
    };
    window.addEventListener('keydown', escape, true);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      window.removeEventListener('keydown', escape, true);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [open]);

  function trigger(index: PersonaNote) {
    return {
      'aria-expanded': active === index,
      'aria-controls': index === 'context' ? panelId : `persona-${id}-task-${index}`,
      onPointerEnter: (event: React.PointerEvent) => {
        if (index !== 'context' && event.pointerType === 'mouse') setActive(index);
      },
      onFocus: (event: React.FocusEvent<HTMLButtonElement>) => {
        if (index !== 'context' && event.currentTarget.matches(':focus-visible')) setActive(index);
      },
      onClick: (event: React.MouseEvent) => {
        if (index !== 'context' && event.detail > 0 && window.matchMedia('(hover: hover)').matches) setActive(index);
        else setActive(current => current === index ? null : index);
      },
    };
  }

  return <article ref={article} data-role={id} aria-labelledby={`persona-${id}`}
    onPointerLeave={e => { if (e.pointerType === 'mouse') setActive(null); }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(null); }}>
    <div className="persona-portrait" data-speaking={speaking}>
      <div className="persona-art"><SlsRolePortrait role={id}/></div>
      <div className="persona-speech" aria-live="polite" aria-atomic="true">
        <svg viewBox="0 0 24 22" aria-hidden="true">
          <path fill="currentColor" d="M24 1Q17 15 1 18Q0 19 2 20Q14 23 24 16Z"/>
        </svg>
        {tasks.map(({ icon, text }, index) =>
          <span key={icon} id={`persona-${id}-task-${index}`} aria-hidden={active !== index}>{text}</span>
        )}
      </div>
      <div className="persona-note" id={panelId} hidden={active !== 'context'} aria-live="polite">
        <strong>{context}</strong>
        {goal}<span><b>Friction</b> {friction}</span><span><b>Needs</b> {need}</span>
      </div>
    </div>
    <h6 id={`persona-${id}`}>{contextLabel}</h6>
    <button type="button" className="persona-need" {...trigger('context')}>
      {summary}<Info size={15} aria-hidden="true"/>
    </button>
    <div className="persona-tasks" role="group" aria-label={`${contextLabel} tasks`}>
      {tasks.map(({ icon, title }, index) =>
        <button key={icon} type="button" {...trigger(index)}>
          <SlsTaskIcon task={icon}/><span>{title}</span>
        </button>
      )}
    </div>
    <div className="persona-screens" onPointerEnter={() => setActive(null)} onFocus={() => setActive(null)}>
      {[{ label: link, screen }, example].map(item =>
        <button key={item.screen} type="button" onClick={() => onInspect(item.screen)}>
          {item.label}<ArrowUpRight size={16} aria-hidden="true"/>
        </button>
      )}
    </div>
  </article>;
}

export function SlsPersonas({ onInspect }: Props) {
  return <section className="ux-study ux-people" aria-labelledby="hub-personas">
    <h4 id="hub-personas">User personas</h4>
    <p>Hover or tap a task to see what each person needs.</p>
    <div className="persona-row">
      {personaGroups.map(({role, contexts}) =>
        <section key={role} className="persona-group" aria-label={role}>
          <h5>{role}</h5>
          {contexts.map(person => <PersonaCard key={person.id} person={person} onInspect={onInspect}/>)}
        </section>
      )}
    </div>
  </section>;
}

export function SlsHandoff({ onInspect }: Props) {
  const [members, administrators] = personaGroups;
  const actor = ({ id, contextLabel }: Persona) => (
    <button key={id} type="button" className="handoff-role" data-role={id}
      onClick={() => onInspect(hubScreen(id === 'admin' ? 'Process Forms' : 'Submit a Form'))}>
      <SlsRolePortrait role={id} closeUp/>
      <span><strong>{id === 'admin' ? administrators.role : contextLabel}</strong>{awardHandoff[id]}</span>
      <Maximize2 size={14} aria-hidden="true"/>
    </button>
  );

  return <section className="ux-study" aria-labelledby="hub-handoff">
    <h4 id="hub-handoff">Who needs to act next?</h4>
    <div className="award-handoff">
      {members.contexts.map(actor)}
      <div className="handoff-merge" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <path d="M0 0C46 0 26 50 70 50H100"/>
          <path d="M0 100C46 100 26 50 70 50H100"/>
        </svg>
        <ChevronRight size={18}/>
      </div>
      <button type="button" className="handoff-form" onClick={() => onInspect(hubScreen('National Medal'))}>
        <SlsTaskIcon task="forms"/>
        <strong>Award application <ArrowUpRight size={15} aria-hidden="true"/></strong>
      </button>
      <div className="handoff-arrow" aria-hidden="true"><ChevronRight size={18}/></div>
      {administrators.contexts.map(actor)}
    </div>
  </section>;
}

const noteIcons = [MessageCircle, Thought, MousePointerClick, Heart];

function EmpathyMap({ onInspect }: Props) {
  return <section className="ux-study" aria-labelledby="hub-empathy">
    <h4 id="hub-empathy">Empathy map</h4>
    <p>How might a member react if their old details reappear after saving?</p>
    <div className="empathy-board">
      <div className="empathy-centre">
        <SlsRolePortrait role="member" closeUp/><strong>Pending club approval</strong>
        <button type="button" onClick={() => onInspect(historyScreen)}>
          Request history <ArrowUpRight size={16} aria-hidden="true"/>
        </button>
      </div>
      {empathy.map(({label, note}, i) => {
        const Icon = noteIcons[i];
        return <div className="empathy-note" key={label}>
          <h5><Icon size={19} aria-hidden="true"/>{label}</h5>
          <strong>{note}</strong>
        </div>;
      })}
    </div>
  </section>;
}

export function SlsMemberStudy({ onInspect }: Props) {
  return <><EmpathyMap onInspect={onInspect}/><JourneyMap onInspect={onInspect} stages={profileJourney}
    label="Preview a profile update" description="Estimated member confidence when changing a first name."/></>;
}
