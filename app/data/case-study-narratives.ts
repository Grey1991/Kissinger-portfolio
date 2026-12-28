import { casePhases, caseReports } from './case-study-phases';
import { hubPhases } from './sls-story';
import { PORTFOLIO_NARRATIVES } from './remaining-case-narratives';
import { CASE_PRESENTATIONS } from './case-study-presentation';
import { isExplanatoryChapter } from './case-study-disclosure';

type Section = { id: string; type: string; title?: string; reference?: boolean; chapterLabel?: string; [key: string]: unknown };
type Narrative = { sections: Section[]; toc: { id: string; label: string }[]; highlightId?: string };
type Chapter = { id: string; label: string; title: string; type?: string; bridge?: string; supportingIds?: string[] };
const NARRATIVES: Record<string, Chapter[]> = {
  courtcanva: [
    { id: 'court-research', type: 'courtcanva-study', label: 'Research', title: 'What do buyers need before a quote?' },
    { id: 'court-process', type: 'courtcanva-study', label: 'Design process', title: 'Where should the estimate live?' },
    { id: 'court-studio', type: 'courtcanva-study', label: 'Version 2', title: 'Resize the court and see the cost' },
    { id: 'court-estimate', type: 'courtcanva-study', label: 'Estimate', title: 'What changed in the estimate?' },
    { id: 'court-comparison', type: 'courtcanva-study', label: 'Usability', title: 'How testing changed the editor' },
    { id: 'reflection', type: 'courtcanva-study', label: 'Reflection', title: 'What I’d do differently' },
  ],
  hubx: [
    { id: 'role', type: 'hubx-study', label: 'My role', title: 'My role & responsibilities' },
    { id: 'context', type: 'hubx-study', label: 'Research', title: 'What makes a bulk change safe?' },
    { id: 'before-after', type: 'hubx-study', label: 'Workspaces', title: 'Trading and risk management' },
    { id: 'visual-style', type: 'hubx-study', label: 'Visual style', title: 'Visual style' },
    { id: 'decisions', type: 'hubx-study', label: 'Design decisions', title: 'Managing risk across servers' },
    { id: 'requirements', type: 'hubx-study', label: 'Field behaviour', title: 'When should a field be editable?' },
    { id: 'reflection', type: 'hubx-study', label: 'Reflection', title: 'What I learned' },
  ],
  slshub: [
    { id: 'case-context', label: '01 · Product & challenge', title: 'A member portal with rules behind every task.' },
    { id: 'key-decisions', label: '02 · Application journey', title: 'From eligibility to club review.' },
    { id: 'rules-governance', label: '03 · Rules & control', title: 'Make permissions and consequences explicit.', bridge: 'Across these workflows, roles, awards and request states determine which actions a member or administrator can take. I used the same permission and confirmation patterns throughout the portal.' },
    { id: 'selected-screens', label: '04 · Interface outcomes', title: 'See the patterns across the portal.', bridge: 'The focused decisions above extend into account access, memberships and operational workflows. These screens show the wider design.' },
    { id: 'responsive-dark', label: '05 · Across devices', title: 'Carry the same tasks onto smaller screens.', bridge: 'Those rules and actions also need to hold on a phone. Responsive layouts and dark mode adapt the presentation while preserving the task structure.' },
    { id: 'design-system', label: '06 · Delivery', title: 'Turn the patterns into a shared implementation.', bridge: 'With the workflows and responsive behaviour defined, the shared component library, field requirements and interaction specifications became the basis for engineering handoff.' },
    { id: 'quality-readiness', label: '07 · Validation', title: 'Check the built experience against the design.', bridge: 'Handoff was followed by implementation reviews: checking rule-driven visibility, status changes and device behaviour with developers and QA.' },
  ],
  surfguard: [
    { id: 'member-menu', type: 'surfguard-comparison', label: 'Menu', title: 'Menu' },
    { id: 'member-search-comparison', type: 'surfguard-comparison', label: 'Member Search', title: 'Member Search & Quick View' },
    { id: 'member-details-comparison', type: 'surfguard-comparison', label: 'Member Details', title: 'Member Details' },
    { id: 'dashboard-comparison', type: 'surfguard-comparison', label: 'Dashboard', title: 'Dashboard' },
    { id: 'case-context', label: '01 · Product & challenge', title: 'Modernise the interface without losing the operation.' },
    { id: 'key-decisions', label: '02 · Forms & exceptions', title: 'Guide member entry and make exceptions actionable.' },
    { id: 'responsive', label: '03 · Across devices', title: 'Keep the record context on tablet and phone.', bridge: 'Once the record has a clear hierarchy, the next question is what must remain visible on a smaller screen. The same membership task provides a direct comparison.' },
    { id: 'design-system', label: '04 · Delivery', title: 'Make the redesign repeatable across modules.', bridge: 'The record patterns need to extend beyond a single screen. Shared components, documented states and developer-ready specifications support delivery across the rebuild.' },
    { id: 'qa-support', label: '05 · Validation', title: 'Refine the design during implementation.', bridge: 'During development, module-user reviews and ticket-level UI checks feed back into the design. The focus is whether the agreed workflows and states survive implementation.' },
  ],
};

export function buildCaseStudyNarrative(projectId: string, original: Section[]): Narrative | null {
  const chapters = caseChapters(projectId, original);
  const presentation = CASE_PRESENTATIONS[projectId];
  if (!chapters || !presentation) return null;
  if (projectId === 'slshub') {
    const order = presentation.order;
    const sections = chapters.filter(section => section.id !== 'interactive-prototype' && section.title?.trim() !== 'Interactive Prototype').map(section => ({
      ...section, reference: false, disclosure: isExplanatoryChapter(projectId, section.id), firstReference: false,
      chapterLabel: presentation.navigation.find(link => link.id === section.id)?.label ?? section.chapterLabel,
    })).sort((a, b) => (order.indexOf(a.id) < 0 ? order.length : order.indexOf(a.id))
      - (order.indexOf(b.id) < 0 ? order.length : order.indexOf(b.id)));
    const before: Record<string, string[]> = {
      'key-decisions': ['hub-research', 'hub-development'],
      'quality-readiness': ['hub-testing'],
      'selected-screens': ['hub-report'],
    };
    const story = sections.flatMap<Section>(section => [
      ...(before[section.id] ?? []).map(id => ({ id, type: 'hub-phase' })),
      section,
    ]);
    return { sections: story, highlightId: order[0], toc: hubPhases };
  }
  const phases = casePhases(projectId);
  const remaining = new Map(chapters.map(section => [section.id, section]));
  const reportId = caseReports[projectId]?.conclusion;
  const conclusion = reportId ? remaining.get(reportId) : undefined;
  const sections: Section[] = [];
  for (const phase of phases) {
    if (phase.id !== 'case-overview') {
      sections.push({ id: phase.id, type: 'hub-phase', conclusion: phase.id === 'hub-report' ? conclusion : undefined });
    }
    for (const id of phase.chapters) {
      const section = remaining.get(id);
      if (!section) throw new Error(`Missing case study chapter ${projectId}/${id}`);
      remaining.delete(id);
      if (id === reportId) continue;
      const label = presentation.navigation.find(link => link.id === id)?.label;
      sections.push({
        ...section, reference: false, firstReference: false, disclosure: false,
        chapterLabel: (projectId === 'memberjoin' && ['hub-research', 'hub-development'].includes(phase.id)) || section.type === 'surfguard-comparison' || label === section.title ? undefined : label,
        presentationBridge: presentation.bridges?.[id],
      });
    }
  }
  // New material stays visible even before it has an explicit phase.
  for (const section of remaining.values()) sections.push({ ...section, reference: false });
  return {
    highlightId: projectId === 'surfguard' ? 'hub-development' : presentation.navigation[0].id,
    sections, toc: phases.map(({ id, label }) => ({ id, label })),
  };
}

/** Preserve the original sections, including galleries and earlier iterations.
 * Editorial headings and added evidence are applied before arranging the phases. */
function caseChapters(projectId: string, original: Section[]) {
  const chapters = new Map(original.map(section => [section.id, section]));
  if (projectId === 'jrfood') {
    // Pair each design decision with its source material, including the original exports.
    const data = Object.fromEntries(chapters);
    return casePhases(projectId).flatMap(phase =>
      phase.chapters.map(id => ({ id, type: 'lunch-study', data }))) as Section[];
  }
  if (projectId === 'nootee') {
    // Keep the source survey, transcript and design exports together for the consolidated chapters.
    const data = Object.fromEntries(chapters);
    return [
      { id: 'case-context', type: 'portfolio-context' },
      ...['research', 'personas-journey', 'flow', 'features', 'note-mvp', 'note-tasks', 'final-ui'].map(id => ({ id, type: 'nootee-study', data })),
    ] as Section[];
  }
  const additions = NARRATIVES[projectId];
  if (additions) {
    for (const chapter of additions) {
      const source = chapters.get(chapter.id) ?? {
        id: chapter.id, type: chapter.type ?? (chapter.id === 'case-context' ? 'case-context' : 'case-evidence'),
      };
      chapters.set(chapter.id, { ...source, title: chapter.title, bridge: chapter.bridge });
    }
    if (projectId === 'surfguard') {
      chapters.set('wrap-up', {
        ...chapters.get('wrap-up'), id: 'wrap-up', type: 'wrapup-section',
        content: 'SurfGuard is partially live, with selected redesigned modules released through a phased modernisation. I designed clearer record structures, responsive layouts and shared patterns, and supported engineering through implementation reviews.',
      });
    }
  } else {
    const story = PORTFOLIO_NARRATIVES[projectId];
    if (!story) return null;
    chapters.set('case-context', { id: 'case-context', type: 'portfolio-context' });
    if (projectId === 'memberjoin') {
      chapters.set('problem-goal', { id: 'problem-goal', type: 'join-research' });
      chapters.set('scope', { id: 'scope', type: 'join-map' });
      chapters.set('joining-journey', { id: 'joining-journey', type: 'joining-journey' });
      chapters.set('ui-walkthrough', { id: 'ui-walkthrough', type: 'join-checkout' });
    }
    for (const group of story.groups) {
      const id = group.ids[0];
      const section = chapters.get(id);
      if (!section) throw new Error(`Missing narrative section ${projectId}/${id}`);
      chapters.set(id, { ...section, title: group.title ?? section.title, bridge: group.bridge });
    }
    for (const [id, content] of Object.entries(story.sectionCopy ?? {})) {
      const section = chapters.get(id);
      if (section) chapters.set(id, { ...section, content });
    }
  }
  return [...chapters.values()];
}
