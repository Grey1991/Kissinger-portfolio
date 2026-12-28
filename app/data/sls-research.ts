import { hubScreen } from './sls-story';

export const editProfile = '/slshub/my-details-edit.png';

// The static crops use a 620px reference width so the original UI stays aligned at every size.
export const researchInputs = [
  {
    title: 'User feedback', source: 'Module users', cadence: 'Monthly reviews',
    text: 'Members needed help finding actions. I tested navigation with volunteers and used seasonal data to prioritise Renew.',
    module: 'Membership', stage: 'Club renewal', decision: 'Where do I renew for my club?',
    reason: 'Two clubs can show Active for the same season. I put Renew and Make Payment on each card so members can confirm the club before paying.',
    file: 'Manage Organisation', src: hubScreen('Manage Organisation'), alt: 'A club membership card showing active status, registered season, Renew and Make Payment',
    crop: { x: 3, y: 122, width: 313 },
  },
  {
    title: 'Business rules', source: 'Service rules', cadence: 'Field by field',
    text: 'I mapped each award rule in Confluence to a control. Eligibility varies by award, even for the same child.',
    module: 'Nipper Tracker', stage: 'Award review', decision: 'Why approve awards separately?',
    reason: 'In the third row, Surf Ed shows Approve while Competition Evaluation shows Not Eligible. I kept each decision beside the child’s attendance and lessons.',
    file: 'Nipper Award Approval', src: hubScreen('Nipper Award Approval'), alt: 'The Nipper awards register with attendance, lessons and separate Approve, Held and Not Eligible states',
    crop: { x: 198, y: 117, width: 340 },
  },
  {
    title: 'Technical validation', source: 'Implementation', cadence: 'Mobile testing',
    text: 'I found that a stray tap mid-scroll could open a record on mobile. Admins would have to go back and find their place.',
    module: 'Find User', stage: 'Mobile results', decision: 'Why give View its own button?',
    reason: 'A whole row is easy to click with a mouse. On a phone, that same space is where people swipe. I made the eye button the only way to open a record.',
    file: 'Find User on mobile', src: '/slshub/find-user-mobile.png', alt: 'A Find User result with a separate green View button marked with an eye beside the user’s name',
    details: '/slshub/view-user-mobile.png',
  },
] as const;

export const historyScreen = hubScreen('Requests Log');
export const desktopProfile = '/slshub/Desktop Form (Light).png';
export const profileScreen = '/slshub/Mobile Form (Light).png';

// Task-based personas. SLSA IT guide page IDs in /wiki/spaces/ITSYSUG/pages/
// Hub overview 2240151922, account setup 2240315760, eLearning 2241659170.
// Family sign-up 2336325652, group management 2446426113, personal vs shared accounts 2448982070.
// Officer access 2248573018, orders 2213642241, Nipper activity permissions 3371106845.
export const personas = [
  {
    id: 'member', contextLabel: 'For myself',
    summary: 'Keep my details up to date and find patrol cover.',
    context: 'Updating my details',
    tasks: [
      { icon: 'membership', title: 'Join & renew', text: 'Create a Hub account and link a membership or join a club. Renew for another season or request a transfer.' },
      { icon: 'training', title: 'Courses & awards', text: 'Enrol in a course through eLearning. Check awards in the Hub and print a transcript.' },
      { icon: 'payment', title: 'Fees & gear', text: 'Pay for club gear where available, cover course or carnival fees and check payment history.' },
      { icon: 'patrol', title: 'Patrol swaps', text: 'Sync shifts to a calendar, request a substitute or cover someone else’s shift. Check hours afterwards.' },
    ],
    example: { label: 'Patrol cover', screen: hubScreen('Patrol Substitutes Needed') },
    goal: 'Change a personal detail on my phone and know the club has received it.',
    friction: 'The old value stays on screen while the club reviews the change.',
    need: 'A way to check progress without submitting twice.',
    screen: profileScreen, link: 'My details',
  },
  {
    id: 'family', contextLabel: 'For my family',
    summary: 'Manage family sign-ups and fees as the primary member.',
    context: 'Applying for someone else',
    tasks: [
      { icon: 'family', title: 'Add members', text: 'As an adult primary member, add new or existing members at the same club and track club approval.' },
      { icon: 'contact', title: 'Child sign-up', text: 'Enter guardian and emergency contacts, sign the declaration for a minor and confirm which details to share.' },
      { icon: 'fees', title: 'Family fees', text: 'Choose fees and optional extras for each person, then check the combined total before paying.' },
      { icon: 'transfer', title: 'Renew & transfer', text: 'Manage the group from one login. Each member still needs their own account for courses and patrol swaps.' },
    ],
    example: { label: 'Family group', screen: hubScreen('Manage Family Group') },
    goal: 'Choose a family member and apply through the right club.',
    friction: 'The person signed in may be different from the applicant.',
    need: 'A clear choice of applicant before gathering evidence.',
    screen: hubScreen('Submit a Form'), link: 'Form setup',
  },
  {
    id: 'admin', contextLabel: 'For my club',
    summary: 'See which requests need my approval and who handles the rest.',
    context: 'Reviewing applications',
    tasks: [
      { icon: 'requests', title: 'Member requests', text: 'Check registrations and profile changes. Review family group requests in SurfGuard before the group becomes active.' },
      { icon: 'forms', title: 'Award forms', text: 'Check the applicant’s club, service history and evidence before deciding which applications to approve.' },
      { icon: 'orders', title: 'Club orders', text: 'With order access, find a payment for the club, inspect its details and export matching orders.' },
      { icon: 'nippers', title: 'Nipper sessions', text: 'Assigned staff track check-ins and check-outs by age group. Award approvals need separate permissions.' },
    ],
    example: { label: 'Nipper awards', screen: hubScreen('Nipper Award Approval') },
    goal: 'Find the forms that need my approval in a shared queue.',
    friction: 'A pending application may belong to another reviewer.',
    need: 'Filters for organisation, status and who can act.',
    screen: hubScreen('Process Forms'), link: 'Review queue',
  },
] as const;

export const personaGroups = [
  { role: 'Club member', contexts: personas.filter(person => person.id !== 'admin') },
  { role: 'Club administrator', contexts: personas.filter(person => person.id === 'admin') },
];

export const awardHandoff = {
  member: 'Check eligibility before uploading proof.',
  family: 'Choose the applicant and club.',
  admin: 'Find assigned forms with “Require my approval”.',
};

export const empathy = [
  { label: 'Says', note: 'Did my change go through?' },
  { label: 'Thinks', note: 'Should I submit it again?' },
  { label: 'Does', note: 'Checks the field again and looks for a receipt.' },
  { label: 'Feels', note: 'Unsure whether the club received the change.' },
];

// Focus the preview on the relevant controls. Coordinates use a 1512px-wide design frame.
export const profileJourney = [
  {
    stage: 'Open profile', short: 'Profile', feeling: 'Ready', screen: desktopProfile,
    action: 'Find the name on file.', response: 'I grouped personal details under one edit action in My Details.',
    crop: [44, 285, 725], alt: 'My Details with the current first and last names',
  },
  {
    stage: 'Edit name', short: 'Edit', feeling: 'Expectant', screen: editProfile,
    action: 'Change a first name.', response: 'Blue fields show which changes need club approval before the member selects Update.',
    crop: [44, 238, 725], alt: 'Blue First Name and Last Name fields beside standard profile fields',
  },
  {
    stage: 'Submit change', short: 'Submit', feeling: 'Uncertain', screen: '/slshub/my-details-blue.png',
    action: 'The old name is still there.', response: 'The receipt confirms submission. A separate notice explains why the name hasn’t changed yet.',
    crop: [0, 74, 1216], alt: 'Submission receipt and pending approval notice above the unchanged name',
  },
  {
    stage: 'Check progress', short: 'Pending', feeling: 'Reassured', screen: '/slshub/my-details-pending.png',
    action: 'The club acts next.', response: 'The Pending Request link stays visible after the receipt disappears. Fields under review stay locked.',
    crop: [0, 72, 1060], alt: 'Pending Request link above the locked name fields',
  },
  {
    stage: 'View history', short: 'History', feeling: 'Informed', screen: historyScreen,
    action: 'Check the latest status.', response: 'Request history shows who processed each request and what the member can still do.',
    crop: [0, 0, 1512], alt: 'Requests log with statuses, processing details and available actions',
  },
] as const;

export const conceptFrames = [
  { name: 'Temporary confirmation', text: 'A receipt confirms submission, but disappears before the member returns.' },
  { name: 'Persistent status', text: 'Keep the reason for the delay beside the record, with a direct link to the request.' },
];

export const profileSketches = [
  { title: 'Sketch A', image: '/slshub/profile-paper-a.png', idea: 'What happens after the confirmation disappears?', alt: 'Pencil sketch of a desktop form. The confirmation disappears, leaving a returning member unsure whether to try again.' },
  { title: 'Sketch B', image: '/slshub/profile-paper-b.png', idea: 'Can the member see who acts next without leaving the record?', alt: 'A shaded pending notice above the desktop details leads to the request history table.' },
];

export const profileFrames = [
  { screen: 'edit', label: 'Edit details', goal: 'Flag fields that need club approval before submission.' },
  { screen: 'pending', label: 'Pending review', goal: 'Keep the status above the record.' },
  { screen: 'history', label: 'Request history', goal: 'Link back to the latest decision.' },
] as const;

// Crop coordinates use the 1512 × 2956 design frame. The original PNG is a 4× export.
export const editFrame = { width: 1512, height: 2956, scale: 4 };

export const approvalFields = [
  {
    label: 'Member details',
    description: 'First Name, Last Name and Post Nominal need club approval. Preferred Name can change straight away.',
    crop: [65, 307, 1382, 269],
    details: [[69, 312, 336, 92], [415, 312, 336, 92], [415, 396, 336, 92], [1107, 480, 336, 92]],
  },
  {
    label: 'Medical details',
    description: 'Both vaccination status fields follow the same approval rule.',
    crop: [410, 1252, 690, 108],
    details: [[415, 1263, 336, 92], [761, 1263, 336, 92]],
  },
  {
    label: 'Guardian information',
    description: 'For members under 18, blue labels mark the guardian’s contact details and communication preferences for club review.',
    crop: [65, 1735, 1382, 188],
    details: [[69, 1741, 336, 176], [422, 1741, 336, 176], [775, 1741, 336, 176], [1128, 1741, 336, 176]],
  },
] as const;

export const profileResults = {
  direct: {
    src: '/slshub/my-details-direct.png', title: 'Updated Successfully!',
    note: 'Preferred Name changes to Kelly on My Details. There’s no request for the club to review.',
  },
  blue: {
    src: '/slshub/my-details-blue.png', title: 'Request Submitted Successfully!',
    note: 'First Name keeps its approved value. The yellow notice links to the request the club will review.',
  },
  both: {
    src: '/slshub/my-details-both.png', title: 'Updated and Request Submitted Successfully!',
    note: 'Preferred Name changes to Kelly. First Name stays as it was until the club approves it. Separate notices explain both outcomes.',
  },
  error: {
    src: '/slshub/my-details-error.png', title: 'Sorry, Operation Failed!',
    note: 'The form stays open with the edits in place. The error asks the member to try again.',
  },
} as const;

// SLSA IT, My Details — member editing and family updates, pages 2248671335 and 2448982017.
export const profileDialogs = [
  {
    title: 'Verify a contact change',
    note: 'A new email address must be verified before it’s saved. A masked address or phone number shows where the code went. Members can retry or request a new code.',
    examples: [
      { src: '/slshub/my-details-email.png', label: 'Email' },
      { src: '/slshub/my-details-email-error.png', label: 'Email error' },
      { src: '/slshub/my-details-sms.png', label: 'SMS' },
      { src: '/slshub/my-details-sms-error.png', label: 'SMS error' },
    ],
  },
  {
    title: 'Ask before updating the family',
    note: 'When the primary member changes their home or postal address, mobile, email or emergency contact, the Hub asks whether to share the update. A new email must be verified first.',
    examples: [
      { src: '/slshub/my-details-family-confirm.png', label: 'Confirmation' },
      { src: '/slshub/my-details-family.png', label: 'Desktop' },
      { src: '/slshub/my-details-family-mobile.png', label: 'Mobile' },
    ],
  },
] as const;

export const familyContactScreen = '/member join slsa/Add contact details for each member, inc. Guardian details where necessary.png';

// Measured on the 1000px-wide Join Form. Each role keeps its original field order.
export const contactExamples = [
  { role: 'Emergency contact', top: 605, fields: ['First name', 'Last name', 'Relationship', 'Mobile'] },
  { role: 'Parent or guardian', top: 698, fields: ['First name', 'Last name', 'Mobile', 'Email'] },
] as const;
