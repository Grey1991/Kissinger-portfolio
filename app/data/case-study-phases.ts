import { hubPhases } from './sls-story';

// Each row names the material for one reading phase, in display order.
// Keep the fourth tab honest when the project stopped before usability testing.
type Plan = {
  review?: string;
  finalLabel?: string;
  overview: string[];
  research: string[];
  development: string[];
  testing: string[];
  report?: string[];
  finalScreens?: string[];
};

const plans: Record<string, Plan> = {
  surfguard: {
    overview: ['summary', 'what-i-owned'],
    research: ['case-context'],
    development: ['member-menu', 'member-search-comparison', 'member-details-comparison', 'dashboard-comparison', 'responsive', 'key-decisions', 'design-system'],
    testing: ['qa-support'],
    report: ['wrap-up'],
  },
  memberjoin: {
    overview: ['case-context', 'overview'],
    research: ['problem-goal', 'scope'],
    development: ['joining-journey', 'ui-walkthrough', 'website-flow', 'hub-journey'],
    review: 'Walkthrough',
    testing: ['demo-video'],
    report: ['status'],
  },
  hubx: {
    overview: ['role'],
    research: ['context', 'before-after'],
    development: ['visual-style', 'decisions'],
    review: 'Validation',
    testing: ['requirements'],
    report: ['outcome', 'reflection'],
  },
  courtcanva: {
    overview: [],
    research: ['court-research'],
    development: ['court-process', 'court-studio', 'court-estimate'],
    testing: ['court-comparison', 'originals'],
    report: ['reflection'],
  },
  surfcom: {
    overview: ['case-context', 'overview'],
    research: ['incident-scenario', 'journey', 'goals'],
    development: ['design-highlights'],
    testing: ['safety-rails'],
    finalLabel: 'Final Product',
    report: ['wrapup', 'demo-video'],
  },
  nootee: {
    overview: ['case-context'],
    research: ['research', 'personas-journey'],
    development: ['flow', 'features', 'note-mvp'],
    testing: ['note-tasks'],
    finalScreens: ['final-ui'],
  },
  jrfood: {
    overview: ['case-context'],
    research: ['research'],
    development: ['flow', 'iterations', 'logo', 'jr-platforms'],
    testing: ['testing', 'jr-booking', 'jr-recovery'],
    finalScreens: ['hifi-section', 'final-polish-gallery', 'final-ui'],
  },
};

export function casePhases(id: string) {
  const plan = plans[id];
  const chapters: Record<string, string[]> = {
    'case-overview': plan.overview, 'hub-research': plan.research,
    'hub-development': plan.development, 'hub-testing': plan.testing, 'hub-report': plan.report ?? [],
  };
  return hubPhases.map(phase => {
    if (phase.id === 'hub-report' && plan.finalScreens) {
      return { id: 'final-screens', label: 'Final Screens', chapters: plan.finalScreens };
    }
    return {
      ...phase, chapters: chapters[phase.id],
      label: phase.id === 'hub-report' && plan.finalLabel ? plan.finalLabel
        : phase.id === 'hub-testing' && plan.review ? plan.review : phase.label,
    };
  });
}

type Report = {
  title: string;
  summary?: string;
  facts: [string, string][];
  // When present, the original conclusion supplies the report body and supporting details.
  conclusion?: string;
};

export const caseReports: Record<string, Report> = {
  slshub: {
    title: 'One portal, from application to review.',
    summary: 'SLS Hub is live. Members can see what they need to provide and track a request after submission. Club staff can find the applications that need their approval.',
    facts: [['Portal rollout', 'Live'], ['Clubs in the network', '316'], ['Network members', '200,000+'], ['Figma components', '50+']],
  },
  surfguard: {
    title: 'A clearer way to find and update member records.',
    conclusion: 'wrap-up',
    facts: [['Rollout', 'Phased'], ['Device layouts', '3'], ['Module reviews', 'Monthly'], ['Figma components', '50+']],
  },
  memberjoin: {
    title: 'From choosing a club to paying the fees.',
    conclusion: 'status',
    facts: [['Design complete', 'V1'], ['Connected systems', '3'], ['Device walkthroughs', '3'], ['Implementation', 'Pending']],
  },
  hubx: {
    title: 'One workspace for MT4 and MT5.',
    conclusion: 'outcome',
    facts: [['Screens designed', '40+'], ['Platforms', 'MT4 & MT5'], ['UI library', 'Ant Design'], ['Product status', 'Migrated']],
  },
  courtcanva: {
    title: 'What changed in Version 2',
    summary: 'Version 1 split saved designs and orders across two pages. I brought them together on the Version 2 dashboard so buyers could pick up where they left off. They can reopen a design for another round of changes or check an order they’ve already placed.',
    facts: [['Editor version', '2.0'], ['Usability findings', '3'], ['Design handoff', 'Complete']],
  },
  surfcom: {
    title: 'From the first alert to shift handover',
    conclusion: 'wrapup',
    facts: [],
  },
};
