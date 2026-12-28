import { SURFGUARD_COMPARISONS as screens } from './surfguard-comparisons';
import { SURFGUARD_FORM_EVIDENCE as form } from './surfguard-form-evidence';

export const guardTeam = ['1–2 BAs', '1 architect', '7–9 developers', '2 QA specialists', 'Senior stakeholders'];

const libraryFile = 'https://www.figma.com/design/keE51vjv5xu2WiNnVObf5c/UI-Design-System---SG';
const libraryUrl = libraryFile + '?node-id=';
const guardComponents = [
  {
    id: 'index', label: 'Index',
    screens: [{
      src: '/surfguard/Ul Design System SG.png',
      alt: 'SurfGuard Figma library with the component directory, typography and colour styles',
    }],
    links: [{ label: 'View library in Figma', url: libraryFile }],
  },
  {
    id: 'buttons', label: 'Buttons',
    screens: [{
      src: '/surfguard/component-buttons.png',
      alt: 'Primary and secondary buttons in two sizes, showing default, hover and disabled states',
    }],
    links: [{ label: 'View in Figma', url: libraryUrl + '2-39' }],
  },
  {
    id: 'fields', label: 'Text fields',
    screens: [
      { src: '/surfguard/component-fields.png', alt: 'Text fields on hover, focus, change and completion' },
      { src: '/surfguard/component-validation.png', alt: 'Text fields with errors, helper text and warnings' },
    ],
    links: [{ label: 'View in Figma', url: libraryUrl + '7506-70142' }],
  },
  {
    id: 'selection', label: 'Selection',
    screens: [
      { src: '/surfguard/component-checkboxes.png', alt: 'Unchecked, checked and indeterminate checkboxes with hover, disabled and error states' },
      { src: '/surfguard/component-radio.png', alt: 'Selected and unselected radio buttons with hover, disabled and error states' },
    ],
    links: [
      { label: 'Checkboxes', url: libraryUrl + '11473-6809' },
      { label: 'Radio buttons', url: libraryUrl + '11473-6810' },
    ],
  },
] as const;

const deviceScreens = [
  screens['member-details-comparison'].after,
  { src: '/surfguard/SG Mobile screenshot.png', alt: 'Phone layout with the working with children warning above memberships' },
];

// Preview windows in the Figma captures, normalised to 860px high.
// Each column uses the same source for desktop, tablet, phone and full inspection.
type Frame = [left: number, top: number, width: number];
export type OwnershipScreen = {
  src: string;
  alt: string;
  board?: { title: string; width: number; frames: [Frame, Frame, Frame] };
};

const responsiveBoards: OwnershipScreen[] = [
  {
    src: '/surfguard/process/responsive-signin.png',
    alt: 'Figma overview of desktop, tablet and phone layouts for sign-in, recovery and verification',
    board: { title: 'Sign in', width: 836, frames: [[155, 125, 119], [109, 456, 59], [66, 609, 29]] },
  },
  {
    src: '/surfguard/process/responsive-dashboard.png',
    alt: 'Figma overview of dashboard panels, charts and requests across three screen sizes',
    board: { title: 'Dashboard', width: 374, frames: [[69, 27, 87], [69, 438, 45], [70, 624, 22]] },
  },
  {
    src: '/surfguard/process/responsive-search.png',
    alt: 'Figma overview of member search, filters and Quick View on desktop, tablet and phone',
    board: { title: 'Find a member', width: 793, frames: [[16, 31, 222], [16, 369, 115], [17, 609, 56]] },
  },
];

type Preview = {
  id: string;
  label: string;
  screens: readonly OwnershipScreen[];
  links: readonly ({ label: string; url: string } | { label: string; section: string })[];
};

type Ownership = {
  id: 'prototype' | 'library' | 'devices' | 'handoff';
  title: string;
  text: string;
  previews: readonly Preview[];
};

export const guardOwnership: Ownership[] = [
  {
    id: 'prototype', title: 'Discovery & prototyping',
    text: 'Mapped workflows and tested prototypes with developers and stakeholders.',
    previews: [
      {
        id: 'flow', label: 'Workflow map',
        screens: [{
          src: '/surfguard/process/workflow-sketch.png',
          alt: 'Reconstructed sketch mapping SurfGuard sign-in, membership, education, patrols, reporting, organisations and administration.',
        }],
        links: [{ label: 'Explore flows & wireframes', section: 'hub-development' }],
      },
      {
        id: 'prototype-map', label: 'Prototype',
        screens: [{
          src: '/surfguard/process/prototype-map.png',
          alt: 'Figma prototype connections across sign-in, account recovery, menus, organisation and member workflows.',
        }],
        links: [{ label: 'Explore the SurfGuard prototype', url: form.context.source!.url }],
      },
    ],
  },
  {
    id: 'library', title: 'Design system & branding',
    text: 'Built and maintained 50+ components and guidelines. Designed the SurfGuard favicon.',
    previews: guardComponents,
  },
  {
    id: 'devices', title: 'Responsive design & QA',
    text: 'Adapted touch layouts and tracked UI fixes per ticket across browsers and devices.',
    previews: [
      {
        id: 'layouts', label: 'Responsive design', screens: responsiveBoards,
        links: [{ label: 'Compare tablet and phone', section: 'responsive' }],
      },
      {
        id: 'checks', label: 'QA validation', screens: deviceScreens,
        links: [{ label: 'See QA checks', section: 'qa-support' }],
      },
    ],
  },
  {
    id: 'handoff', title: 'Handoff & collaboration',
    text: 'Aligned the team on rules and constraints. Documented interactions in Dev Mode.',
    previews: [{
      id: 'ready', label: 'Sign-up screens marked ready for development.',
      screens: [{ src: '/surfguard/SurfGuard Dev Mode.png', alt: 'SurfGuard handoff file showing the Sign Up page marked Ready and grouped account screens' }],
      links: [{ label: 'View handoff file', url: 'https://www.figma.com/design/PtpQ1q57zmzz7pZWRQuDwX/SurfGuard-Dev-Mode?node-id=426-50' }],
    }],
  },
];
