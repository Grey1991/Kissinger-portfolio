// Coordinates on the original five-page artwork, expressed on a 1040 × 2925 grid.
// The outlines let the devices sit directly on the paper without the old slide backgrounds.
type Detail = {
  box: [number, number, number, number];
  outline?: [number, number][];
  alt: string;
};

export const brochureArt = {
  login: {
    box: [409, 60, 616, 507], alt: 'SLS Hub sign-in on a laptop',
    outline: [[410,426],[415,420],[589,294],[598,293],[600,284],[702,67],[708,62],[715,62],[1016,144],[1022,150],[1022,156],[917,400],[906,408],[906,412],[737,562],[725,565],[717,563],[413,434]],
  },
  dark: {box:[61,772,306,331], alt:'Dashboard in dark mode'},
  light: {box:[390,772,306,331], alt:'Dashboard in light mode'},
  mobile: {
    box:[758,788,188,312], alt:'Dashboard on a phone',
    outline:[[759,1065],[781,811],[785,799],[797,791],[807,790],[901,792],[913,795],[923,804],[928,818],[945,1049],[942,1061],[934,1068],[924,1070],[896,1067],[893,1085],[885,1095],[871,1099],[773,1081],[764,1076]],
  },
  apps: {
    box:[4,1284,651,349], alt:'Recently Used and All Applications on a laptop',
    outline:[[5,1602],[47,1601],[74,1594],[74,1291],[79,1285],[580,1285],[585,1291],[585,1594],[611,1601],[654,1602],[654,1606],[617,1626],[591,1631],[68,1631],[41,1626],[5,1606]],
  },
  more: {box:[484,1854,203,388], alt:'More menu with membership, patrol and award shortcuts'},
  settings: {box:[698,1855,227,105], alt:'Settings menu with notification and state logo options'},
  account: {box:[698,1974,227,266], alt:'User menu with profile, password, administrator tools and dark mode'},
  phones: {
    box:[260,2515,396,317], alt:'Edit Organisation and Find User on two mobile devices',
    outline:[[261,2727],[265,2714],[272,2704],[453,2537],[467,2533],[478,2536],[485,2542],[526,2601],[526,2546],[531,2530],[543,2522],[626,2516],[641,2519],[651,2527],[654,2545],[654,2797],[650,2812],[639,2823],[626,2825],[544,2819],[532,2813],[526,2799],[526,2655],[359,2827],[343,2830],[330,2825],[266,2741]],
  },
  profile: {box:[668,2409,333,218], alt:'My Details form with grouped, collapsible sections'},
  tracker: {box:[668,2639,333,217], alt:'Nipper Tracker with session filters and attendance records'},
} satisfies Record<string, Detail>;

export const guideLabels = ['Welcome', 'Dashboard', 'Applications', 'Menus', 'Tables & forms', 'Quick reference'];

export const shortcuts = [
  ['Renew or pay','Memberships'], ['Manage your club links','Organisation(s)'],
  ['Update a family group','Family Group(s)'], ['Check a request','History'],
  ['Find a shift','Patrols'], ['Check attendance','Nipper Tracker'],
];

export const brochurePages = [
  { src: '/slshub/sls-guide-1.png', alt: 'SLS Hub member and club guide, dashboard and applications' },
  { src: '/slshub/sls-guide-2.png', alt: 'Menus, forms, lists and submission shortcuts' },
];
