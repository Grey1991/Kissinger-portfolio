import { SlsJourney } from "./SlsJourney";
import { SurfGuardResearch } from './SurfGuardResearch';
import { SurfGuardFormDecisions } from './SurfGuardFormDecisions';
import { ScreenFigure } from './ScreenFigure';
import { CASE_EVIDENCE } from '../../data/case-study-evidence';
import type { CaseScreen } from '../../data/case-study-presentation';
type Props = { projectId: string; onInspect: (src: string) => void };
export function CaseStudyContext({ projectId, onInspect }: Props) {
  if (projectId === 'surfguard') return <SurfGuardResearch onInspect={onInspect}/>;
  if (projectId !== 'slshub') return null;
  const evidence = CASE_EVIDENCE.slshub;
  const screen: CaseScreen = { src: '/slshub/Desktop Dashboard(Light).png', alt: 'SLS Hub dashboard showing member actions, memberships, awards and patrols', label: 'The member portal', caption: 'Product overview. The application decisions connect eligibility, submission and review within this wider member portal.' };
  return <div className="space-y-7">
    <h3 className="case-study-heading text-2xl font-semibold text-white md:text-3xl">A member portal with rules behind every task.</h3>
    <p className="max-w-3xl text-sm leading-relaxed text-slate-400">{evidence.intro}</p>
    <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
      <ScreenFigure screen={screen} onInspect={onInspect} />
      <div className="space-y-6">
        <div><h4 className="mb-2 text-base font-semibold text-white">The challenge</h4><p className="text-sm leading-relaxed text-slate-400">{evidence.comparison[0].text}</p></div>
        <div><h4 className="mb-2 text-base font-semibold text-white">My responsibility</h4><p className="text-sm leading-relaxed text-slate-400">I led UI/UX from workflow definition through interface design, prototyping, developer handoff and implementation QA, working with BAs, architecture, development, QA and senior stakeholders.</p></div>
        <div><h4 className="mb-2 text-base font-semibold text-white">The design question</h4><p className="text-sm leading-relaxed text-slate-400">How can a member understand what to submit, while an administrator gets the context needed to review it?</p></div>
      </div>
    </div>
  </div>;
}

export function SurfGuardResponsiveEvidence({ onInspect, notes, checkItems }: Pick<Props, 'onInspect'> & { notes?: string; checkItems?: string[] }) {
  return <div className="space-y-7">
    <h3 className="case-study-heading text-2xl font-semibold text-white md:text-3xl">Keep the record context on tablet and phone.</h3>
    <p className="max-w-3xl text-sm leading-relaxed text-slate-400">On tablet, category tabs sit above the club membership cards. On phone, categories become expandable sections and navigation moves into a menu. The warning, selected membership and section actions stay available in both layouts.</p>
    <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,.52fr)] [&>figure:last-child]:mx-auto [&>figure:last-child]:w-full [&>figure:last-child]:max-w-[22rem]">
      {CASE_EVIDENCE.surfguard.opening.map(screen => <ScreenFigure key={screen.src} screen={screen} onInspect={onInspect} />)}
    </div>
    <div className="sg-responsive-notes">
      <h4>Responsive implementation scope</h4>
      <p className="mt-4 leading-relaxed">{notes}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5">{checkItems?.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
    <p className="max-w-3xl text-sm leading-relaxed text-slate-400">The layout changes to fit the screen; the relationship between the person, their memberships and the available actions stays intact. These responsive rules also become part of the implementation handoff.</p>
  </div>;
}

export function CaseStudyDecisions({ projectId, onInspect, onNavigate }: Props & { onNavigate: (id: string) => void }) {
  if (!Object.hasOwn(CASE_EVIDENCE, projectId)) return null;
  if (projectId === 'surfguard') return <SurfGuardFormDecisions onInspect={onInspect}/>;
  return <div className="space-y-10"><SlsJourney onInspect={onInspect} onNavigate={onNavigate} /></div>;
}
