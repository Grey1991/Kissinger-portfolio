import { caseReports } from '../../data/case-study-phases';
import type { ReactNode } from 'react';

type Phase = { id: string; label: string };
type Conclusion = {
  id: string;
  content?: string;
  heroText?: string;
  outcomes?: { title: string; desc: string }[];
};

function Report({ projectId, conclusion }: { projectId: string; conclusion?: Conclusion }) {
  const report = caseReports[projectId];
  const paragraphs = conclusion?.content?.split('\n\n') ?? [];
  const lead = report.summary || conclusion?.heroText || paragraphs.shift();
  return <div id={conclusion?.id} className="case-report">
    <h3 className="case-study-heading">{report.title}</h3>
    <p className="story-lead">{lead}</p>
    {!!report.facts.length && <dl className="report-strip">
      {report.facts.map(([label, value]) => <div key={label}>
        <dt>{label}</dt><dd data-long={value.length > 7 || undefined}>{value}</dd>
      </div>)}
    </dl>}
    {!!conclusion?.outcomes?.length && <div className="report-outcomes">
      {conclusion.outcomes.map(outcome => <article key={outcome.title}>
        <h4>{outcome.title}</h4><p>{outcome.desc}</p>
      </article>)}
    </div>}
    {paragraphs.map(paragraph => <p className="report-note" key={paragraph}>{paragraph}</p>)}
  </div>;
}

export function CaseStudyPhase({ id, phases, projectId, conclusion, children }: {
  id: string; phases: Phase[]; projectId: string; conclusion?: Conclusion; children?: ReactNode;
}) {
  const index = phases.findIndex(phase => phase.id === id);
  const title = <h2 className="phase-title"><span>0{index + 1}</span>{phases[index].label}</h2>;
  if (id === 'case-overview') return title;
  return <section className="hub-phase" id={id} tabIndex={-1}>
    {title}
    {id === 'hub-report' && <Report projectId={projectId} conclusion={conclusion}/>}
    {children}
  </section>;
}
