import { SURFGUARD_FORM_EVIDENCE } from './surfguard-form-evidence';

export const memberMenu = {
  ...SURFGUARD_FORM_EVIDENCE.context,
  title: 'Menu',
  summary: 'I placed Find Members above Add Member so staff can check for an existing record first. Quick Access offers the same search from the sidebar.',
  alt: 'SurfGuard Menu with Find Members first in the Members group and a Find shortcut under Quick Access.',
};

type Stage = { src: string; alt: string; label: string; decision?: string };

type Comparison = {
  title: string; summary?: string;
  steps?: string;
  wireframe?: Stage;
  before: Stage;
  after: Stage;
};

/** Before and after are original captures. The low-fi is a reconstruction.
 * Member Details compares legacy desktop with the supplied redesigned tablet
 * record, not a claim that the captures use an identical viewport or member.
 * Review identifying record data before any future public publication.
 */
export const SURFGUARD_COMPARISONS: Record<string, Comparison> = {
  'dashboard-comparison': {
    title: 'Dashboard',
    before: {
      src: '/surfguard/Legacy Dashboard.png', label: 'Before · legacy Dashboard',
      decision: 'The old dashboard led with membership statistics. It gave staff no overview of pending requests.',
      alt: 'Legacy SurfGuard Dashboard showing membership trends, current and financial memberships, retention, patrol contribution and gender reports.',
    },
    wireframe: {
      src: '/surfguard/process/dashboard.png', label: 'Low-fi · layout exploration',
      alt: 'Desktop wireframe with a club notice, member requests, family groups and transfers above two reporting charts.',
      decision: 'I grouped member, family and transfer requests above the registration and award charts.',
    },
    after: {
      src: '/surfguard/Dashboard Prototype.png', label: 'After · Dashboard prototype',
      decision: 'The prototype keeps reports in view and shows clubs which requests need attention before they open a record.',
      alt: 'Redesigned SurfGuard Dashboard prototype with navigation, notices, member and family request actions, transfer actions and reporting widgets.',
    },
  },
  'member-search-comparison': {
    title: 'Member Search & Quick View', steps: '02–03',
    summary: 'The original form split names, phone numbers and email addresses across separate fields. I brought keyword search, filters, results and Quick View together so staff could check a match without starting over.',
    before: {
      src: '/surfguard/Legacy Member Search.png', label: 'Before · legacy search',
      alt: 'Legacy SurfGuard member search: organisation filters and separate member identity fields above an empty result area.',
    },
    after: {
      src: '/surfguard/Member Search and Quick View.png', label: 'After · search & quick-view prototype',
      alt: 'Redesigned SurfGuard member search with keyword search, organisation filters, result table and a member quick-view panel alongside the results.',
    },
  },
  'member-details-comparison': {
    title: 'Member Details', steps: '04',
    summary: 'A compliance warning was easy to miss between fields in the old record. I moved it above the grouped details and kept each membership’s actions with its club.',
    before: {
      src: '/surfguard/Legacy Member Details.png', label: 'Before · legacy desktop record',
      alt: 'Legacy SurfGuard desktop member record with general details, contact fields and memberships arranged in a long form.',
    },
    after: {
      src: '/surfguard/SG Tablet screenshot.png', label: 'After · redesigned tablet record',
      alt: 'Redesigned SurfGuard tablet member record with a compliance warning, category tabs, membership cards and grouped sections.',
    },
  },
};

export const SURFGUARD_CAPTURE_SOURCES = {
  presentation: 'Kissinger-Hu-ZENE-AI-30-Minute-Presentation.pptx',
  searchSlides: [11, 12],
  detailsSlide: 13,
  legacyDashboard: 'User-provided Desktop/old. dashboard.png; replaces the earlier public-guide capture.',
  dashboardPrototype: 'https://www.figma.com/proto/9LLFJrvwoOhqIXs0xgAJbs/SG-Clickable-Prototype--Copy-?page-id=0%3A1&node-id=35110-523921&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=36365%3A1519657',
  dashboardCapture: 'Original desktop first viewport captured directly from the Figma prototype at 1512 × 982; not a stitched full-scroll page. Interface values are examples, not impact metrics.',
};
