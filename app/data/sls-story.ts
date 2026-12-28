export const hubScope = {
  network: 'SLS Hub serves a national network of 200,000+ members across 316 clubs.',
  contribution: 'I led the design of membership renewals, patrol scheduling and award applications, including eligibility checks and club approvals. I worked with engineers from handoff through QA.',
  platform: 'Desktop & mobile · Dark mode',
  toolIcons: {
    Figma: '/slshub/tools/figma.svg',
    Jira: '/slshub/tools/jira.svg',
    Confluence: '/slshub/tools/confluence.svg',
  } as Record<string, string>,
};

export const hubPhases = [
  { id: 'case-overview', label: 'Overview' },
  { id: 'hub-research', label: 'Research' },
  { id: 'hub-development', label: 'Development' },
  { id: 'hub-testing', label: 'Testing' },
  { id: 'hub-report', label: 'Project Wrap-up' },
];

export const qaChecks = [
  { label: 'Browser Matrix', value: 'Chrome / Safari / Edge', scenario: 'Open a confirmation dialog', check: 'Can the user reach both actions and dismiss the dialog?' },
  { label: 'Responsive Behaviours', value: 'Desktop / Tablet / Mobile', scenario: 'Manage offers on a phone', check: 'When rows become cards, are the status and actions still together?' },
  { label: 'Permission Logic', value: 'Role Gating Validated', scenario: 'Change the role or required award', check: 'Are restricted modules hidden when prerequisites are missing?' },
  { label: 'Design Fidelity', value: 'Documented Handoff', scenario: 'Submit a profile change', check: 'Does the pending notice explain which details still need approval?' },
];

export const hubSteps = [
  {
    label: 'Check eligibility', role: 'Member', file: 'Submit a Form',
    alt: 'Application setup with the applicant, club, form type and eligibility guidance',
    caption: 'Members apply for themselves or someone else. The form shows the relevant rules as soon as they select the club and award.',
  },
  {
    label: 'Submit evidence', role: 'Member', file: 'National Medal',
    alt: 'National Medal Clasp form with membership seasons, patrol hours, supporting documents and a declaration',
    caption: 'Members check their seasons and patrol hours, upload supporting documents and confirm the declaration before submitting.',
  },
  {
    label: 'Review applications', role: 'Club administrator', file: 'Process Forms',
    alt: 'Process Forms queue with organisation, status and approval filters',
    caption: 'The queue pairs each applicant with their organisation and status. Reviewers filter by branch, status or “Require my approval”.',
  },
];

export const awardVariants = [
  {
    label: 'TAF Re-endorsement', file: 'TAF Re-Endorsement',
    caption: 'Reviewers need to see prerequisite awards and the member’s training and assessment history.',
  },
  {
    label: 'TAF Long Service Award', file: 'TAF Long Service Award',
    caption: 'Members can check verified assessments by season and add any missing assessments with supporting documents.',
  },
];

export const hubScreen = (file: string) => `/slshub/Selected Screens /${file}.png`;
