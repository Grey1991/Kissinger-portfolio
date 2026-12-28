export const platforms = [
  {
    name: 'MetaTrader 4',
    terminal: '/hubx/MetaTrader 4 before.png',
    concept: '/hubx/concepts/mt4-order-exposure.png',
    alt: 'MT4 concept comparing open orders on LD4 and SY3 and exposure by symbol',
    focus: 'Where is exposure concentrated?',
    detail: 'I grouped open orders by server and symbol so operators can see which instruments account for the most exposure.',
  },
  {
    name: 'MetaTrader 5',
    terminal: '/hubx/MetaTrader 5 before.png',
    concept: '/hubx/concepts/mt5-holiday-sessions.png',
    alt: 'MT5 concept comparing early closes with regular trading hours on NY4 and ABC Live',
    focus: 'Which markets close early?',
    detail: 'I marked early closes on a shared UTC timeline so operators can compare holiday hours with the usual schedule on each server.',
  },
];

export const fieldSpecification = '/hubx/BA Document.png';

export const responsibilities = [
  {
    key: 'test-task',
    title: 'Research & testing',
    detail: 'I compared MT4 and MT5 workflows and mapped where a bulk update could affect the wrong server.',
    image: '/hubx/server-selection-sketch.png',
    alt: 'Illustrated test task for setting holiday hours on DEV 1 while leaving DEV 2 unchecked',
  },
  {
    key: 'prototype',
    title: 'UI design & prototyping',
    detail: 'I prototyped trading hours, symbols and account groups in Figma.',
    image: '/hubx/prototype-map.png',
    alt: 'HubX Figma prototype map showing connections between trading administration screens',
  },
  {
    key: 'spec',
    title: 'Handoff & QA',
    detail: 'I documented field rules in Confluence and checked the build against them.',
    image: fieldSpecification,
    alt: 'HubX field specification showing the fiat currency rule in the DigitsField row',
  },
];

export type Workflow = {
  title: string;
  need: string;
  headline: string;
  featured: string;
  screens: {
    label: string;
    file: string;
    alt: string;
    decision: string;
    // Bounds in the 790px reference view of the recording, including black margins.
    focus: readonly [x: number, y: number, width: number, height: number];
  }[];
};

export const workflows: Workflow[] = [
  {
    title: 'Efficiency',
    need: 'Can I set the same hours once?',
    headline: 'Set holiday hours once',
    featured: 'holiday',
    screens: [
      {
        label: 'General', file: 'holiday-general',
        decision: 'For recurring holidays, I added a yearly repeat option beside the date so operators could reuse the schedule.',
        alt: 'Holiday settings with a date, working hours and an annual repeat option',
        focus: [242, 195, 90, 33],
      },
      {
        label: 'Symbols', file: 'holiday-symbols',
        decision: 'A holiday can affect a whole market or just a few instruments. I let operators combine both in one list.',
        alt: 'Holiday symbol list covering all major forex pairs, gold and silver',
        focus: [251, 193, 107, 79],
      },
      {
        label: 'Servers', file: 'holiday',
        decision: 'I kept server selection separate from the hours. One rule can cover several servers while an unchecked server keeps its usual schedule.',
        alt: 'Server selection with DEV 1 checked and DEV 2 left unchecked',
        focus: [247, 160, 95, 81],
      },
    ],
  },
  {
    title: 'Accuracy',
    need: 'Have I picked the right group?',
    headline: 'Check the group before its limits',
    featured: 'groups',
    screens: [
      {
        label: 'Groups', file: 'groups',
        decision: 'Group names can repeat. I placed the full group path beside the server so operators can distinguish a test group from a live one.',
        alt: 'ABC-Live-MT5 group list with DEMO and REAL paths and their margin thresholds',
        focus: [170, 105, 159, 149],
      },
      {
        label: 'Margin limits', file: 'group-margin',
        decision: 'The list pairs two percentages in one column. In the editor, I gave each limit its own label so operators can check which one they’re changing.',
        alt: 'Separate fields for margin call and stop out levels in percent',
        focus: [248, 183, 258, 36],
      },
    ],
  },
  {
    title: 'Control',
    need: 'Who can edit each module?',
    headline: 'Check access before editing',
    featured: 'access',
    screens: [
      {
        label: 'Directory', file: 'users',
        decision: 'I kept status in the directory so admins can spot a disabled account without opening each profile.',
        alt: 'User directory showing account status alongside each name and email',
        focus: [545, 320, 76, 48],
      },
      {
        label: 'Permissions', file: 'access',
        decision: 'An enabled account tells you little about permissions. I put module access in a side panel so admins can check it without entering edit mode.',
        alt: 'User details panel showing full access to Times and Symbols beside the directory',
        focus: [423, 351, 215, 94],
      },
      {
        label: 'Edit user', file: 'user-edit',
        decision: 'I kept the login switch separate from access groups so an admin can disable an account without rewriting its permissions.',
        alt: 'User form with separate controls for account status and access group',
        focus: [449, 182, 80, 40],
      },
    ],
  },
  {
    title: 'Confidence',
    need: 'Can I catch a mistake before it goes live?',
    headline: 'Review live hours before applying',
    featured: 'time-review',
    screens: [
      {
        label: 'Schedule', file: 'schedule',
        decision: 'I showed the full week together so an operator can spot days with no trading hours before editing the schedule.',
        alt: 'ABC Live MT5 weekly schedule with no trading hours set for Sunday',
        focus: [365, 122, 201, 73],
      },
      {
        label: 'Edit hours', file: 'time-edit',
        decision: 'I used an hourly grid for quick edits. One misplaced click can change a whole hour, so Submit opens a review.',
        alt: 'Hourly grid with the first hours of Sunday selected in blue during editing',
        focus: [239, 127, 138, 32],
      },
      {
        label: 'Review', file: 'time-review',
        decision: 'I kept a review step after Submit so operators can compare the new hours with the current schedule and correct a mistake before it goes live.',
        alt: 'Sunday changes from N/A to 00:00–24:00, with Back to Edit and Apply Changes actions',
        focus: [479, 116, 133, 47],
      },
    ],
  },
];

export function featuredScreen(flow: Workflow) {
  return flow.screens.find(screen => screen.file === flow.featured) ?? flow.screens[0];
}

// Supporting designs stay accessible without mixing them into the four tasks.
export const supportingScreens = [
  {
    title: 'Group and symbol settings',
    folder: '/hubx/range/',
    screens: [['Commissions', 'commission'], ['Reports', 'reports'], ['Symbols', 'symbol'], ['Execution', 'execution'], ['Swaps', 'swap']],
  },
  {
    title: 'Concepts with simulated data',
    folder: '/hubx/concepts/',
    screens: [['Bulk review', 'review-groups'],
      ['Update results', 'update-results'], ['Symbol comparison', 'compare-symbols'], ['Approval history', 'change-details']],
  },
] as const;

// These are inferences from workflow material, not interview quotes.
export const riskNotes = [
  { lens: 'Questions', notes: ['Can I reuse these hours?', 'Can I edit this module?'] },
  { lens: 'Thinks', notes: ['Which server should stay open?', 'Is this the live group?'] },
  { lens: 'Does', notes: ['Checks group names against servers.', 'Compares old and new hours.'] },
  { lens: 'Feels', notes: ['Rushed when repeating a change.', 'Cautious about a live update.'] },
] as const;

// Successive states of Add New Groups → Reports in hubx demo video.mp4 (02:21–02:24).
export const reportChecks = [
  {
    file: 'reports-data', title: 'Generate daily data',
    detail: 'Client statements become available. Email delivery stays disabled.',
    alt: 'Only Generate daily data is selected. The client statement option is enabled.',
  },
  {
    file: 'reports-statements', title: 'Generate statements',
    detail: 'Email delivery becomes available. The mail server is still locked.',
    alt: 'Daily data and client statements are selected. Email is available but unchecked.',
  },
  {
    file: 'reports-email', title: 'Send by email',
    detail: 'Operators can now choose a mail server and copy support.',
    alt: 'Email delivery is selected. The mail server and support copy controls are enabled.',
  },
];

export const deliveredWorkspaces = [
  {
    src: '/hubx/MetaTrader 4 After.png', title: 'MT4 · Open orders',
    detail: 'The server stays visible beside each order as operators filter the list.',
  },
  {
    src: '/hubx/MetaTrader 5 after.png', title: 'MT5 · Holiday coverage',
    detail: 'One row shows the server, date, hours and symbols covered by each holiday.',
  },
];
