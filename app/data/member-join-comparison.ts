const screen = (name: string) => '/member join slsa/' + name + '.png';
const archive = '/member-join/process/';
const demo = '/member-join/walkthrough/';

// Coordinates use the source artwork. Only the laptop surround is trimmed in previews.
export type Box = readonly [x: number, y: number, width: number, height: number];
export type JoinDetail = {
  label: string;
  src: string;
  alt: string;
  canvas: Box;
  sourceWidth: number;
  focus: Box[];
};
const desktop = { sourceWidth: 990, canvas: [105, 16, 782, 508] } as const;

export type Comparison = {
  task: string;
  decision: string;
  source?: string;
  from: JoinDetail;
  to: JoinDetail;
};

export const joinRevisions = {
  club: {
    task: 'Find a club nearby',
    decision: 'I added suburb and postcode search. Families can tap a pin to check the distance without scanning the whole list.',
    source: 'https://lifesaving.com.au/app/uploads/SLSA-How-to-Join-or-Rejoin-a-Club.pdf#page=2',
    from: { label: 'Original form · Club name', src: archive + 'legacy-club.png',
      alt: 'The old form asks for the club name.', sourceWidth: 1750, canvas: [0,0,1750,476], focus: [[23,285,705,119]] },
    to: { label: 'Search or select a pin · Sample locations', src: demo + 'club-results.png',
      alt: 'A map and four nearby clubs with contact details and distances.', ...desktop, focus: [[239,56,514,423]] },
  },
  price: {
    task: 'Check the price upfront',
    decision: 'Parents can check who’s included and compare the cost before they create an account.',
    source: 'https://longreef.com/wp-content/uploads/2022/09/Long-Reef-SLSC-Instructions-to-Join-Family.pdf#page=3',
    from: { label: 'Earlier form · Separate prices', src: archive + 'legacy-fees.png',
      alt: 'A separate price dropdown for each family member.', sourceWidth: 1090, canvas: [0,0,1090,511], focus: [[6,72,755,312]] },
    to: { label: 'Family estimate · $1 per member in this demo', src: demo + 'estimate.png',
      alt: 'Family membership options and an itemised estimate above the Join Now button.', ...desktop, focus: [[235,99,522,219]] },
  },
  contacts: {
    task: 'Enter shared details once',
    decision: 'The adult’s details carry over to the child’s guardian fields. Parents can still choose a different emergency contact.',
    from: { label: 'Primary member', src: demo + 'adult.png',
      alt: 'The adult enters their name, mobile number and email.', ...desktop, focus: [[132,174,266,122]] },
    to: { label: 'Child’s form · Parent or guardian', src: demo + 'guardian.png',
      alt: 'The guardian fields sit below a separate emergency contact section.', ...desktop, focus: [[130,379,533,66]] },
  },
  selection: {
    task: 'Keep the total in sight',
    decision: 'Your Selection keeps the club, family and fees beside the form. Parents can see how each extra changes the total.',
    from: { label: 'First prototype · Open the cart', src: screen("Expanded 'cart' showing selected fees"),
      alt: 'The fee breakdown in a drop-down cart.', sourceWidth: 900, canvas: [0,0,900,450], focus: [[687,56,187,347]] },
    to: { label: 'Your Selection · Two members', src: screen('Payment Summary'),
      alt: 'Club cap in the list of extras and a running total in the sidebar.', sourceWidth: 1332, canvas: [0,0,1332,863],
      focus: [[65,519,860,53],[1012,610,274,199]] },
  },
} satisfies Record<string, Comparison>;

export const adultFields: Box[] = [[138,197,124,21],[270,197,124,21],[138,269,124,21],[270,269,124,21]];
export const guardianFields: Box[] = [[138,417,124,21],[270,417,124,21],[401,417,124,21],[532,417,126,21]];
export const contactSample = ['Alex', 'Chen', '0412 345 678', 'alex@example.com'];

// Example pin assignments on the schematic map. Names and distances come
// from the four result rows in the desktop walkthrough, not live geodata.
export const clubExamples = [
  { name: 'Test NSW Club', suburb: 'Bondi Beach', postcode: '2026', distance: '2.5 km', x: 89.1, y: 50, rect: [248,271,496,43] },
  { name: 'Bondi Surf Bathers LSC', suburb: 'Bondi Beach', postcode: '2026', distance: '0 km', x: 45, y: 50, rect: [248,321,496,43] },
  { name: 'North Bondi SLSC', suburb: 'North Bondi', postcode: '2026', distance: '1 km', x: 74.4, y: 27.5, rect: [248,371,496,53] },
  { name: 'Tamarama SLSC', suburb: 'Tamarama', postcode: '2026', distance: '4 km', x: 73.8, y: 72.5, rect: [248,431,496,43] },
] as const;
