import { ArrowRight } from 'lucide-react';

export function SurfGuardRecord() {
  return <div className="sg-record">
      <div className="max-w-3xl">
        <p className="mb-3 text-xs uppercase tracking-widest text-slate-500">Information hierarchy</p>
        <h4>Separate the person from their memberships.</h4>
        <p className="text-sm leading-relaxed text-slate-400">A member can belong to several organisations. The record needs both person-level information and membership-specific status, season and rights. Tabs divide record categories. Club cards identify the membership under review, with related fields and edit actions grouped together.</p>
      </div>
      <div>
        <ol className="sg-rules">
          {[
            ['Keep the exception visible', 'The working-with-children check warning sits above the record sections, with a direct Edit action. It remains visible in both supplied layouts.'],
            ['Establish the active organisation', 'Club cards identify the membership being viewed. Membership status, category and season are then shown together in the detail panel.'],
            ['Place actions at the right scope', 'Each section has its own edit control. View and Add stay with the family group they affect.'],
          ].map(([title, text], i) => <li key={title}><p className="mb-2 text-sm font-semibold text-white"><span className="mr-3 text-[var(--accent)]">0{i + 1}</span>{title}</p><p className="text-sm leading-relaxed text-slate-400">{text}</p></li>)}
        </ol>
      </div>
      <div className="sg-route">
        <span>Review warning</span><ArrowRight size={15} aria-hidden="true" /><span>Select membership</span><ArrowRight size={15} aria-hidden="true" /><span>Inspect details</span><ArrowRight size={15} aria-hidden="true" /><span>Use the section action</span>
      </div>
  </div>;
}
