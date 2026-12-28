import { SURFGUARD_COMPARISONS as screens } from './surfguard-comparisons';
import { SURFGUARD_FORM_EVIDENCE as form } from './surfguard-form-evidence';
import { SURFGUARD_SCREENS, SURFGUARD_GUIDE_ASSETS as guides } from './surfguard-workspaces';

const dashboard = screens['dashboard-comparison'].after;
const search = screens['member-search-comparison'].after;
const record = screens['member-details-comparison'].after;

// Detail views are measured in original screenshot pixels. Full screens open unchanged.
export const guardInputs = [
  {
    id: 'requests', task: 'Review requests', short: 'Requests', method: 'Monthly reviews with club staff',
    question: 'What needs action today?',
    reason: 'The old dashboard led with trends. I moved pending requests above the charts and put a count beside each action.',
    module: 'Dashboard', src: dashboard.src, alt: dashboard.alt,
    crop: { x: 291, y: 450, width: 792, height: 336, originalWidth: 1512 },
  },
  {
    id: 'duplicates', task: 'Check for duplicates', short: 'Duplicates', method: 'Membership rules',
    question: 'Is this the same person?',
    reason: 'Names alone can be misleading. I paired each match with masked contact details, club names and the actions staff can take.',
    module: 'Add Member', src: form.exception.src, alt: form.exception.alt,
    crop: { x: 357, y: 267, width: 798, height: 381, originalWidth: 1512 },
  },
  {
    id: 'clubs', task: 'Review memberships', short: 'Clubs', method: 'Tablet and phone checks',
    question: 'What stays visible across clubs?',
    reason: 'On smaller screens, staff could miss a failed NSW Working with Children Check. I kept the warning above the club cards.',
    module: 'Member Details', src: record.src, alt: record.alt,
    crop: { x: 90, y: 95, width: 672, height: 272, originalWidth: 780 },
  },
] as const;

// A walkthrough of the supplied designs. The confidence curve is illustrative.
export const guardJourney = [
  {
    stage: 'Find members', short: 'Find', feeling: 'Ready', screen: form.context.src,
    action: 'Where do I start?', response: 'Quick Access puts Find beside Add and Pending. The full Members menu keeps less frequent tasks within reach.',
    crop: [0, 345, 520], alt: 'Member shortcuts next to the operational menu',
  },
  {
    stage: 'Narrow results', short: 'Filter', feeling: 'Focused', screen: search.src,
    action: 'Keep the search in view.', response: 'Organisation and status filters stay beside the matching rows. I can narrow the list without rebuilding my search.',
    crop: [99, 125, 855], alt: 'Organisation filters beside member search results',
  },
  {
    stage: 'Check identity', short: 'Verify', feeling: 'Uncertain', screen: search.src,
    action: 'Which record is right?', response: 'A phone search returns four results in this example. Quick View brings identity and a compliance warning into the list before I open a full profile.',
    crop: [950, 52, 562], alt: 'Quick View with member ID, warning and contact details',
  },
  {
    stage: 'Select club', short: 'Club', feeling: 'Reassured', screen: record.src,
    action: 'One person, several clubs.', response: 'Each club card shows its own season, status and category. Selecting a card sets the context for the details below.',
    crop: [154, 488, 1320], alt: 'Club cards above the membership details panel',
  },
  {
    stage: 'Review rights', short: 'Rights', feeling: 'Confident', screen: record.src,
    action: 'Check what applies here.', response: 'The selected club’s competition rights, age category and patrol exemption appear together. Edit belongs to that section.',
    crop: [150, 826, 1320], alt: 'Membership details showing competition rights and patrol exemption',
  },
] as const;

// One destination per module from the menu prototype. The demo only changes local state.
export const shortcutExamples = [
  { group: 'Members', task: 'Add Member' },
  { group: 'Patrols', task: 'Patrol Logs' },
  { group: 'Education', task: 'Assessment Request List' },
  { group: 'Reports', task: 'Award History Report' },
  { group: 'Org Management', task: 'Manage Gear & Equipment' },
  { group: 'Nippers', task: 'Generate Certificates' },
  { group: 'System Admin', task: 'Manage Special Access' },
  { group: 'Maintenance', task: 'Awards' },
  { group: 'Beach safety', task: 'ABSAMP' },
] as const;

export type Shortcut = typeof shortcutExamples[number]['task'];
export const initialFavourites: Shortcut[] = ['Add Member', 'Patrol Logs', 'Awards', 'Assessment Request List'];

export const releasedExamples = [
  { title: 'Member filters', insight: 'Narrow a list by season or patrol team.', need: 'I need to narrow a long list by club, season or patrol team.', screen: { ...SURFGUARD_SCREENS[1], caption: 'The released filters combine membership status with season, patrol team and pending requests. Open the full panel to see the date of birth and age filters.' } },
  { title: 'Assessment queue', insight: 'See which stage needs action.', need: 'I need to see which assessments still need approval or award allocation.', screen: { ...SURFGUARD_SCREENS[2], caption: 'Released assessment queue. Counts show the work at each stage, from submission to results processing.', source: { label: 'Official assessment guide', url: guides[2].page } } },
  { title: 'Awards & proficiencies', insight: 'Compare holders with current proficiency.', need: 'I need to compare award holders with members who are proficient this season.', screen: { ...SURFGUARD_SCREENS[2].companions![0], label: 'Awards & proficiencies', caption: 'The released dashboard pairs award totals with current-season proficiency for each qualification.', source: { label: 'Official awards guide', url: guides[3].page } } },
];

export const duplicateChoices = [
  { title: 'View Member Details', hint: 'Confirm the match', detail: 'Check the existing profile against the applicant’s details before adding another record.' },
  { title: 'Transfer Member', hint: 'Existing membership', detail: 'When the person already belongs to another club, start a transfer from the matching row.' },
  { title: 'Contact Helpdesk', hint: 'Needs support', detail: 'If the records look wrong or the match needs assistance, the administrator can ask for help from the same dialog.' },
];

export const wireStages = [
  {
    file: 'menu', title: 'Menu → Find a Member',
    alt: 'Menu selected in the sidebar, with Find a Member first in the Members group.',
    decision: 'I put Find a Member at the top of the Members menu so staff can search for an existing record before adding one.',
  },
  {
    file: 'search', title: 'Member Search',
    alt: 'Phone search with organisation, status and season filters beside four member results.',
    decision: 'Keep the filters beside the four matches so staff can narrow the search without starting again.',
  },
  {
    file: 'quick-view', title: 'Quick View',
    alt: 'The first result stays selected alongside a panel with a warning, two memberships and a link to the full profile.',
    decision: 'The side panel shows the selected person’s warning and clubs. Closing it keeps the same results in view.',
  },
  {
    file: 'details', title: 'Member Details',
    alt: 'A working with children check above the Bermagui and Bondi cards. The edit action belongs to the selected Bermagui membership.',
    decision: 'Switching from Bermagui to Bondi changes the membership and its edit action. The person’s warning stays visible.',
  },
];
