const screen = (name: string) => '/member join slsa/' + name + '.png';
const process = '/member-join/process/';

export const joinPeople = [
  {
    role: 'member', name: 'New member', question: 'Which club suits me?',
    decision: 'I want to compare nearby clubs and see the cost before I create an account.',
    focus: 'Club search', context: 'Pair map pins with a list people can compare.',
    path: ['Postcode or suburb', 'Use my location', 'Map and distances', 'Club contact details'],
  },
  {
    role: 'family', name: 'Parent or guardian', question: 'Am I joining too?',
    decision: 'I need to know who is included in the family price before I fill in our details.',
    focus: 'Family estimate', context: 'Show who the estimate covers.',
    path: ['Children only', 'Adult and children', 'Fees per member', 'Optional extras'],
  },
  {
    role: 'returning', name: 'Existing member', question: 'Renew or transfer?',
    decision: 'I already belong to a club. What do I choose if I’m moving to another one?',
    focus: 'Membership action', context: 'Separate the action from the membership type.',
    path: ['First club → Join', 'Same club → Renew', 'New club → Transfer', 'Unsure → Find account'],
  },
] as const;

// The shared journey preview uses a 1512-unit canvas, regardless of export scale.
function crop(width: number, x: number, y: number, span: number): [number, number, number] {
  const scale = 1512 / width;
  return [x * scale, y * scale, span * scale];
}

const price = screen('Logic Flow Step 4. Review fees and costs and redirect to SLS Hub');
const club = screen('Confirm or select different club');
const family = screen('Family Group Name and Member Details');
const walkthrough = (name: string) => '/member-join/walkthrough/' + name + '.png';
const preparation = screen('Overview of what will be required to complete the process');
const declarations = screen('Membership and Guardian (where req.) Declarations');
const feeSummary = screen('Payment Summary');

// Landing page plus the four guided decisions in the website flow.
const exploration = [
  {
    stage: 'Landing page', short: 'Start', feeling: 'Curious',
    action: 'Where do I start?', response: 'In the first prototype, Start Your Journey opens a guide for people deciding how to join.',
    screen: screen('Website Landing Page'), crop: crop(780, 0, 0, 780),
    alt: 'Join the Movement landing page with Start Your Journey above the membership figures.',
  },
  {
    stage: 'Membership type', short: 'Type', feeling: 'Considering',
    action: 'Who is joining?', response: 'I put Individual, Family and Nipper side by side, with the age range on the Nipper card.',
    screen: screen('Logic Flow Step 1. Choose the type of membership'), crop: crop(780, 24, 63, 732),
    alt: 'Individual, Family and Nipper choices with short descriptions and the Nipper age range.',
  },
  {
    stage: 'Choose an action', short: 'Action', feeling: 'Unsure',
    action: 'What if I change clubs?', response: 'I separated who’s joining from what they want to do. Changing clubs means Transfer, even for a whole family.',
    screen: screen('Logic Flow Step 2. Choose Type of Action'), crop: crop(780, 4, 160, 772),
    alt: 'Join a Club, Renew Membership and Transfer to Another Club with guidance for each choice.',
  },
  {
    stage: 'Club search', short: 'Club', feeling: 'Comparing',
    action: 'Which club is within reach?', response: 'Postcode, suburb or location narrows the search. The map shows where clubs are and the list gives distances and contacts.',
    screen: screen('Logic Flow Step 3. Select a club'), crop: crop(780, 26, 279, 730),
    alt: 'Club map and the first two results with distances, addresses, phone numbers and email.',
  },
  {
    stage: 'Fee estimate', short: 'Fees', feeling: 'Informed',
    action: 'What does the price cover?', response: 'I broke the estimate down by member before sign-up. The page flags vouchers and explains which extras can change the total.',
    screen: price, crop: crop(780, 12, 51, 756),
    alt: 'Selected club, primary and additional member fees, and the family base total.',
  },
] as const;

export const joinPreparation = preparation;

// Crop only the component in the detail pane. Keep the entire walkthrough frame
// or design export available for inspection. Coordinates are in original pixels.
const videoPanel = [2978, 2078, 286, 529, 970] as const;
export const selectionStages = [
  {
    label: 'Family group', short: 'Group', marker: '40%', src: walkthrough('group'), detail: videoPanel,
    question: 'Did I choose the right club?',
    note: 'I carried the club and membership type into the form. A parent can check both while naming the family group.',
  },
  {
    label: 'Primary member', short: 'Adult', marker: '50%', src: walkthrough('adult'), detail: videoPanel,
    question: 'Whose details go here?',
    note: 'The form asks for the adult’s details first. The family name and fee estimate stay beside those fields.',
  },
  {
    label: 'First member saved', short: 'Saved', marker: '60%', src: walkthrough('first-member'), detail: videoPanel,
    question: 'Who have I added?',
    note: 'Saving the adult updates the family name to show one member. The fee estimate still covers both places.',
  },
  {
    label: 'Family review', short: 'Review', marker: '70%', src: family, detail: [1333,1000,132,302,554],
    question: 'Are we both included?',
    note: 'The count now shows two members. A parent can edit either record here and check the fees without going back to the estimate.',
  },
  {
    label: 'Declarations', short: 'Sign', marker: '80%', src: declarations, detail: [1331,1000,131,302,554],
    question: 'Who am I signing for?',
    note: 'The form switches to the guardian declaration. The group, member count and club stay in place for a final check.',
  },
  {
    label: 'Joining fees', short: 'Fees', marker: '90%', src: feeSummary, detail: [1332,998,130,303,733],
    question: 'Why did the total change?',
    note: 'A $20 club cap appears on its own line. The two $1 memberships stay visible so the family can account for all $22.',
  },
  {
    label: 'Secure payment', short: 'Pay', marker: '99%', src: screen('Complete Payment'), detail: [1335,1001,132,303,733],
    question: 'Is this the amount I agreed to?',
    note: 'I kept the $22 breakdown beside the payment options so the family can compare it with the amount on the Pay button.',
  },
  {
    label: 'Sports voucher', short: 'Voucher', marker: '−$20', src: walkthrough('voucher'), detail: [2978,2078,286,529,1286],
    question: 'Did the voucher apply?',
    note: 'The voucher gets its own deduction. The summary and the checkout both show $2 due before the parent pays.',
  },
  {
    label: 'Receipt', short: 'Receipt', marker: '$2 paid', src: screen('Confirmation'), detail: [1331,260,110,811,680],
    question: 'What happens after payment?',
    note: 'The receipt replaces the sidebar. It confirms the $2 payment and explains that the club still needs to review the application.',
  },
] as const;

const familyJourney = [
  {
    stage: 'Family options', short: 'Who', feeling: 'Unsure',
    action: 'Can just the children join?', response: 'I put the children-only option next to the family option, above the estimate, so a parent can check who the price covers.',
    screen: walkthrough('family-fee'), crop: crop(560, 130, 62, 300),
    alt: 'Family fee estimate with options to join together or register only the children.',
  },
  {
    stage: 'Get ready', short: 'Prep', feeling: 'Prepared',
    action: 'Do I have time now?', response: 'Before Get Started, the form estimates under ten minutes and lists what to have ready.',
    screen: preparation, crop: crop(780, 39, 119, 701), alt: 'Quick & Easy Process estimate and what to prepare.',
  },
  {
    stage: 'Add a child', short: 'Child', feeling: 'Careful',
    action: 'Whose contact details?', response: 'I grouped the child’s details, emergency contact and parent or guardian contact separately. The family summary stays alongside.',
    screen: walkthrough('guardian'), crop: crop(560, 70, 132, 312),
    alt: 'Child contact details, emergency contact and a separate parent or guardian section in the join form.',
  },
  {
    stage: 'Give consent', short: 'Sign', feeling: 'Guided',
    action: 'Can I sign for my child?', response: 'The guardian confirms their relationship alongside the membership declaration.',
    screen: declarations, crop: crop(1331, 20, 119, 952),
    alt: 'Member acknowledgement and separate parent or guardian declaration.',
  },
  {
    stage: 'After payment', short: 'Paid', feeling: 'Reassured',
    action: 'What happens next?', response: 'The receipt confirms payment and explains that the club still needs to review the application.',
    screen: screen('Confirmation'), crop: crop(1331, 271, 460, 789), alt: 'Receipt options and next steps starting with club review.',
  },
] as const;

const payment = {
  stage: 'Pay & submit', short: 'Pay', feeling: 'Ready',
  action: 'How can I pay?', response: 'The checkout groups card, Apple Pay and Google Pay in one place before submission.',
  screen: screen('Check summary of order and choose payment method inc. promo code and:or sports vouchers'),
  crop: crop(540, 15, 285, 510), alt: 'Shared checkout controls in the family prototype, showing three payment methods.',
} as const;

// Coordinates in the original 1474 × 992 flow. Show only the relevant row
// and keep the whole diagram available through the existing lightbox.
const individualDetails = {
  screen: screen('SLS Hub Flow'),
  excerpt: {
    title: 'Individual · Hub step 3 of 4', imageWidth: 1474, imageHeight: 992,
    x: 521, y: 514, width: 626, height: 108, focusX: 772, focusWidth: 124,
  },
  alt: 'Individual flow highlighting Personal Details.',
};

const individualJourney = [
  {
    stage: 'Join individually', short: 'Start', feeling: 'Exploring',
    action: 'Can I join on my own?', response: 'I put Individual beside Family and Nipper so people joining alone can start directly.',
    screen: exploration[1].screen, crop: crop(540, 20, 86, 335),
    alt: 'Individual Member and Family Membership options on the public website.',
  },
  {
    stage: 'Find a club', short: 'Club', feeling: 'Unsure',
    action: 'Which club is closest?', response: 'The list pairs each club with a distance and contact details before the fee estimate.',
    screen: screen('Logic Flow Step 3. Select a club'), crop: crop(540, 18, 267, 504),
    alt: 'Shared club finder with map pins and distances in the results list.',
  },
  {
    stage: 'Confirm club', short: 'Check', feeling: 'Informed',
    action: 'Do I search again?', response: 'I carried the selected club into the form and kept the search below it for anyone who needs to change clubs.',
    screen: club, crop: crop(780, 24, 83, 729),
    alt: 'The selected club above the option to search for a different club.',
  },
  {
    stage: 'Enter details', short: 'Details', feeling: 'Confident',
    action: 'Do I need a family group?', response: 'Solo applicants go straight from personal details to checkout, skipping the family form.',
    ...individualDetails,
  },
  payment,
] as const;

// The prototype groups both routes under Renew. Use the released Hub guide for
// the account-linking and season rules, separate from the Member Join artwork.
const guides = {
  renewal: 'https://slsitjira.atlassian.net/wiki/spaces/ITSYSUG/pages/2244575251/How+to+renew+your+membership',
  linking: 'https://slsitjira.atlassian.net/wiki/spaces/ITSYSUG/pages/2240872450/I+am+a+current+or+past+member+of+a+club',
};

function hubReference(file: string, alt: string, area: ReturnType<typeof crop>, guide = guides.renewal) {
  return { screen: '/member-join/guide/' + file + '.png', alt, crop: area, guide };
}

const renewJourney = [
  {
    stage: 'Choose renewal', short: 'Renew', feeling: 'Familiar',
    action: 'Do I have an account?', response: 'Renew lets members sign in or find their account if they’re unsure. This example follows an existing account.',
    screen: walkthrough('renew'), crop: crop(560, 164, 82, 232),
    alt: 'Renew on the public landing page with Yes, I have an account and No / Not Sure options.',
  },
  {
    stage: 'Check my club', short: 'Club', feeling: 'Checking',
    action: 'Which club am I renewing?', response: 'I can check my registered season and membership category on the club card before selecting Renew.',
    ...hubReference('club', 'Registered season, membership category and Renew on the club card.', crop(639, 25, 212, 559)),
  },
  {
    stage: 'Next season', short: 'Season', feeling: 'Certain',
    action: 'Which season can I renew?', response: 'My current season is already covered. Only next season is available when I accept the declaration.',
    ...hubReference('declaration', 'Selected season and checked member declaration on Renew Membership.', crop(1864, 18, 95, 735)),
  },
  {
    stage: 'Review fees', short: 'Fees', feeling: 'Deciding',
    action: 'What does renewal cost?', response: 'The fee selector pairs the price with the season, so I can check the base fee before choosing extras.',
    ...hubReference('renewal-fee', 'Renewal fee selector with the amount and season together.', crop(1881, 16, 87, 714)),
  },
  {
    stage: 'Payment method', short: 'Pay', feeling: 'Ready',
    action: 'When do I pay?', response: 'Card payments go through with the request. Clubs that accept other methods can let me submit first.',
    ...hubReference('payment', 'Payment options and Pay and Submit Request in the SLS Hub guide.', crop(928, 8, 402, 912)),
  },
] as const;

const rejoinJourney = [
  {
    stage: 'Return to club', short: 'Return', feeling: 'Unsure',
    action: 'Am I a new member again?', response: 'The Hub welcome screen includes past members under Renew, even after a break.',
    screen: screen('Directed to join:renew start page with previously selected choice highlighted.png '),
    crop: crop(540, 269, 158, 155), alt: 'The Hub’s Renew option explicitly includes current and past club members.',
  },
  {
    stage: 'Find my record', short: 'Match', feeling: 'Searching',
    action: 'Can I find my old record?', response: 'The form checks my name and date of birth. It also accepts another first name I may have used.',
    ...hubReference('match', 'Member Verification form with the alternate first name option.', crop(742, 18, 14, 704), guides.linking),
  },
  {
    stage: 'Link account', short: 'Link', feeling: 'Cautious',
    action: 'Can I still get the code?', response: 'An email or SMS code links my record. There’s a help option if both contacts are out of date.',
    ...hubReference('verification', 'Masked email, mobile and help options for receiving a verification code.', crop(688, 81, 101, 530), guides.linking),
  },
  {
    stage: 'Choose season', short: 'Season', feeling: 'Informed',
    action: 'Can I come back this season?', response: 'A past registration lets me choose this season or next. I confirm the season and declaration before fees.',
    ...hubReference('season', 'Season selector and unchecked declaration before the member continues.', crop(1877, 14, 79, 784)),
  },
  {
    stage: 'Confirm return', short: 'Submit', feeling: 'Reassured',
    action: 'What am I submitting?', response: 'Both paths end with a final check. I can review the club, season and total before submitting.',
    ...hubReference('submit', 'Final renewal confirmation showing season, club, total and Go Back.', crop(638, 24, 37, 590)),
  },
] as const;

export const joinJourneys = [
  {
    name: 'Explore', stages: exploration, initial: 0, heights: [39, 58, 94, 53, 25],
    description: 'The first prototype guides a family through four decisions before sign-up.',
  },
  {
    name: 'Individual', stages: individualJourney, initial: 0, heights: [47, 92, 44, 32, 24],
    description: 'A new member needs to find a nearby club and check the cost before signing up.',
  },
  {
    name: 'Family', stages: familyJourney, initial: 0, heights: [91, 34, 68, 48, 26],
    description: 'A parent checks the estimate, adds a child and signs on their behalf.',
  },
  {
    name: 'Renew', stages: renewJourney, initial: 0, heights: [32, 59, 29, 54, 25],
    description: 'The website checks for an account. The Hub guide shows the rest of the renewal.',
  },
  {
    name: 'Rejoin', stages: rejoinJourney, initial: 0, heights: [100, 78, 89, 48, 25],
    description: 'The Hub guide shows how a past member can link an old record. Linked accounts skip verification.',
  },
] as const;

// Reserve the tallest caption at each breakpoint so switching paths never shifts the preview.
export const journeyCaptions = [...new Set(joinJourneys.flatMap(journey => [...journey.stages]))];

export const joinSketch = process + 'selection-sketch.png';
export const joinMaps = [
  { label: 'Website', src: screen('SLS Website Flow'), note: 'Choose a membership, action and club before reviewing the price.' },
  { label: 'SLS Hub', src: screen('SLS Hub Flow'), note: 'Families add members. Returning members verify their record before choosing renewal options.' },
  { label: 'All systems', src: screen('System Overview Flow'), note: 'Member Join ends at confirmation. SurfGuard receives the application for club review and reporting.' },
] as const;

export const joinFrames = [
  { title: 'Find a club', file: 'club', src: screen('Logic Flow Step 3. Select a club'),
    note: 'Pair map pins with a list showing distance and contact details.' },
  { title: 'Check the price', file: 'fees', src: price,
    note: 'Separate the base cost from extras before the account step.' },
  { title: 'Add family members', file: 'family', src: family,
    note: 'Keep the club and fees in view while a parent edits each member.' },
].map(frame => ({ ...frame, wire: process + frame.file + '.svg' }));
