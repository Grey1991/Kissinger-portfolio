export type NarrativeGroup = { label: string; ids: string[]; title?: string; bridge?: string };
export type PortfolioNarrative = {
  title: string; purpose: string; question: string;
  screen: { src: string; alt: string; caption: string; phone?: boolean };
  groups: NarrativeGroup[]; status: string; sectionCopy?: Record<string, string>;
};
export const PORTFOLIO_NARRATIVES: Record<string, PortfolioNarrative> = {
  memberjoin: {
    title: 'Redesigning the club application form.',
    purpose: 'I moved club choice and fees ahead of account creation. A running summary then follows families through the form to payment.',
    question: 'How can a parent check who they’re registering, which club they chose and what they’ll pay without retracing their steps?',
    screen: { src: '/member join slsa/Logic Flow Step 4. Review fees and costs and redirect to SLS Hub.png', alt: 'Membership fee review before continuing to SLS Hub account creation', caption: 'The fee review establishes membership type and club before the handover to SLS Hub. Values shown are prototype examples.' },
    groups: [
      { label: 'People and tasks', ids: ['problem-goal', 'scope'] },
      { label: 'Journey decisions', ids: ['joining-journey', 'ui-walkthrough', 'website-flow', 'hub-journey'] },
      { label: 'Device walkthroughs', ids: ['demo-video'] },
      { label: 'Status & reflection', ids: ['status'], title: 'Design complete; implementation pending.' },
    ],
    status: 'I completed V1 design and prototyping for the joining and renewal journey. Implementation was pending at the recorded stage.',
  },
  surfcom: {
    title: 'Has an ambulance been sent?',
    purpose: 'A 000 call comes in from Bondi Beach. Police invite Surf Life Saving NSW to help. As a SurfCom operator updates the location, a reply arrives. A colleague is about to take over.',
    question: 'Can the next operator tell the difference between a request that was seen and a unit that was dispatched, without reading the entire conversation?',
    screen: { src: '/surfcom icems/View Incident Details.png', alt: 'Incident details with service, location and priority above a message log', caption: 'In the first layout, the log starts below the form. A new reply can sit outside the operator’s view.' },
    groups: [
      { label: 'Operational journey', ids: ['incident-scenario', 'journey'], bridge: 'The ICEMS scope describes a call shared by Police, Surf Life Saving NSW and Ambulance. I followed one example through the prototype to see what each reply actually confirms.' },
      { label: 'Interaction decisions', ids: ['design-highlights'] },
      { label: 'Risk & uncertainty', ids: ['safety-rails'] },
      { label: 'Final Product', ids: ['wrapup', 'demo-video'] },
    ],
    status: 'I delivered the tested design and subsequent iterations for SurfCom ICEMS. Implementation was still in progress at the documented stage.',
  },
  nootee: {
    title: 'A workspace for unfinished thoughts',
    purpose: 'A lecture, a task list and a quick reminder all start differently.',
    question: 'How can someone write immediately and still find the note a week later?',
    screen: { src: '/nootee/nootee hi-fi/Lecture Notes.png', alt: 'Lecture Notes in the Study folder', caption: 'The folder, date and media tools stay beside the open note.' },
    groups: [],
    status: 'Laptop design with mobile concepts.',
  },
  jrfood: {
    title: 'Make a short lunch break easier to plan.',
    purpose: 'JR Food Court is an office canteen project connecting food pre-ordering, collection status and table booking in one mobile service journey.',
    question: 'How can staff know what to order, when to collect it and where to sit before their break time runs out?',
    screen: { src: '/jr food court/jr hi-fis/Home Page.png', alt: 'JR Food Court home screen with food search, categories, reorder cards and table navigation', caption: 'Food search and Order again support the ordering entry point; Tables stays available in the primary navigation.', phone: true },
    groups: [
      { label: 'Research & service priorities', ids: ['research', 'define', 'define-solutions'], title: 'Prioritise speed and certainty.', bridge: 'The home screen is only an entry point. Staff research identified uncertainty around collection and seating as part of the same lunch-break problem.' },
      { label: 'Ordering & seating flow', ids: ['flow'], title: 'Connect the order to the rest of the break.', bridge: 'The priorities become two connected task paths: selecting and paying for food, and arranging seating for dining in.' },
      { label: 'Design development', ids: ['iterations', 'lowfi-carousel', 'hifi-section', 'logo', 'logo-img'], title: 'Develop the journey from wireframes to visual detail.', bridge: 'With the ordering and seating paths defined, the original iterations show how screen hierarchy, interaction detail and visual identity developed.' },
      { label: 'Testing & refinement', ids: ['testing', 'final-polish', 'final-polish-gallery'], title: 'Refine the actions and collection cues.', bridge: 'Once the task paths were defined, testing feedback informed touch targets and queue-status presentation in the high-fidelity direction.' },
      { label: 'Prototype walkthrough', ids: ['outcomes-video'], bridge: 'The walkthrough shows how ordering and collection fit together in the proposed mobile experience.' },
      { label: 'Status & reflection', ids: ['final-ui'], title: 'Delivered high-fidelity service design.' },
    ],
    status: 'I delivered a high-fidelity prototype covering food ordering, collection status and seating, with the complete service journey and interaction design.',
  },
};
