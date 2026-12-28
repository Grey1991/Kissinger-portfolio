import Image from 'next/image';
import { CalendarDays, MonitorSmartphone, PenTool, Wrench } from 'lucide-react';
import { hubScope } from '../../data/sls-story';

type Props = {
  project: {
    id?: string; subtitle: string; category: string; summary: string;
    details: { year: string; role: string; platform: string; tools: string };
  };
};

const title = 'Project scope & my contribution';

export function OriginalCaseIntroduction({ project }: Props) {
  const { details } = project;
  const hub = project.id === 'slshub';
  return <section className="hub-intro">
    <h3 className="case-study-heading">{title}</h3>
    <p>{hub ? `${hubScope.network} ${hubScope.contribution}` : project.summary}</p>
    <dl className="case-scope-meta">
      <div>
        <dt><PenTool size={16} aria-hidden="true" />Role</dt>
        <dd>{details.role}</dd>
      </div>
      <div>
        <dt><CalendarDays size={16} aria-hidden="true" />Period</dt>
        <dd>{details.year.replace('-', '–')}</dd>
      </div>
      <div>
        <dt><MonitorSmartphone size={16} aria-hidden="true" />Platform</dt>
        <dd>{hub ? hubScope.platform : details.platform}</dd>
      </div>
      <div>
        <dt><Wrench size={16} aria-hidden="true" />Tools</dt>
        <dd className="hub-tools">
          {details.tools.split(', ').map(tool => <span key={tool}>
            {hubScope.toolIcons[tool]
              ? <Image src={hubScope.toolIcons[tool]} alt="" width={19} height={19} />
              : <ToolMark tool={tool} />}
            {tool}
          </span>)}
        </dd>
      </div>
    </dl>
  </section>;
}

function ToolMark({ tool }: { tool: string }) {
  if (tool === 'Miro') return <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="5" fill="#ffda32"/><path fill="#181733" d="M4 4h3l3 6-1-6h3l4 6-2-6h3l3 6-3 10h-3l2-9-4 9H9l1-9-3 9H4l2-10z"/>
  </svg>;
  if (tool === 'Ant Design') return <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 11 12 2 2 12l10 10 8-8" stroke="#1677ff" strokeWidth="3" strokeLinejoin="round" fill="none"/>
    <circle cx="12" cy="12" r="3.4" fill="#ef4956"/>
  </svg>;
  const xd = tool === 'Adobe XD';
  if (!xd && tool !== 'Illustrator') return null;
  return <span className={xd ? 'tool-xd' : 'tool-ai'} aria-hidden="true">{xd ? 'Xd' : 'Ai'}</span>;
}
