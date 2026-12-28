import { hubScreen } from './sls-story';

type Rect = [left: number, top: number, width: number, height: number];

export type WorkflowScreen = {
  src: string;
  label: string;
  alt: string;
  crop: Rect;
  focus: Rect;
};

type Workflow = {
  id: string;
  topic: string;
  question: string;
  decision: string;
  screens: WorkflowScreen[];
};

// Crop and focus coordinates use the same 840px-wide reference as each desktop
// screen. The scanner uses its own 477px-wide reference. Lightboxes use the original.
export const workflows: Workflow[] = [
  {
    id: 'membership',
    topic: 'Membership',
    question: 'Which membership am I changing?',
    decision: 'A member can belong to several clubs. I kept Renew and Make Payment on each club’s card. In the family view, I put Add Member in the group header and individual actions beside the person they affect.',
    screens: [
      {
        src: hubScreen('Manage Organisation'),
        label: 'Club membership',
        alt: 'Club card with membership status, season, renewal and payment actions',
        crop: [25, 152, 386, 206], focus: [45, 312, 347, 36],
      },
      {
        src: hubScreen('Manage Family Group'),
        label: 'Family group',
        alt: 'Family group actions above a list with a separate menu for each dependent',
        crop: [315, 121, 502, 222], focus: [689, 231, 52, 105],
      },
    ],
  },
  {
    id: 'patrols',
    topic: 'Patrols',
    question: 'Do I need cover, or can I help?',
    decision: 'I gave each task its own tab. Members request cover from their roster or choose “I can do this” on an open shift. Both views keep the team and role beside the action.',
    screens: [
      {
        src: hubScreen('Upcoming Patrols'),
        label: 'Request a substitute',
        alt: 'Upcoming patrols with a Request Substitute button for each available shift',
        crop: [413, 192, 379, 123], focus: [689, 235, 95, 34],
      },
      {
        src: hubScreen('Patrol Substitutes Needed'),
        label: 'Offer to cover a shift',
        alt: 'Substitute requests with the role, member and I can do this action on the same row',
        crop: [408, 192, 384, 124], focus: [711, 285, 71, 29],
      },
    ],
  },
  {
    id: 'nippers',
    topic: 'Nipper Tracker',
    question: 'Who’s still checked in? Who’s ready for an award?',
    decision: 'I kept recent card scans visible on mobile and paired check-in and check-out on the roster so organisers can spot who’s still there. On the Awards tab, they can check attendance and lessons alongside each approval.',
    screens: [
      {
        src: hubScreen('Session Check-in'),
        label: 'Session attendance',
        alt: 'Session register with check-in times and separate check-out controls',
        crop: [396, 187, 418, 110], focus: [486, 195, 196, 98],
      },
      {
        src: hubScreen('Nipper Award Approval'),
        label: 'Award review',
        alt: 'Attendance, lessons and eligibility beside the individual award approval controls',
        crop: [276, 195, 532, 108], focus: [280, 222, 135, 79],
      },
      {
        src: hubScreen('RFID:NFC Check-in:out'),
        label: 'Card check-in',
        alt: 'RFID scanner with check-in mode and the names and times of recent scans',
        crop: [0, 0, 477, 840], focus: [17, 285, 445, 223],
      },
    ],
  },
];
