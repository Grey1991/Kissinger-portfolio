import { Ambulance, ClipboardCheck, PhoneCall, Send } from 'lucide-react';

export const surfScreen = (name: string) => '/surfcom icems/' + name + '.png';

// A walkthrough of the example incident in the prototype. These are display
// times from the design, independent of the viewer's clock and playback speed.
export const responseSteps = [
  {
    label: 'Alert', time: '15:46', icon: PhoneCall, route: 'Public → Police',
    title: 'Which incident needs me?',
    detail: 'A 000 call reaches Police. They open an ICEMS incident and invite Surf Life Saving NSW.',
    decision: 'I put the ID, time and location together so the operator can check the alert before acknowledging it.',
    state: 'Awaiting acknowledgement', image: 'SOS Popup', frame: 'alert',
    alt: 'Bondi Beach rescue notification with one Acknowledge action',
  },
  {
    label: 'Accept', time: '15:47', icon: ClipboardCheck, route: 'Police → SLSNSW',
    title: 'Who has acknowledged it?',
    detail: 'SurfCom acknowledges the invitation. The incident stays open while the agencies coordinate.',
    decision: 'I paired each reply with a sender and a time so the next operator can see who responded.',
    state: 'SLSNSW acknowledged', image: 'Incident recap', frame: 'accept',
    alt: 'Police record and the acknowledgement from SLSNSW in the message log',
  },
  {
    label: 'Request', time: '15:47', icon: Send, route: 'SLSNSW → Ambulance',
    title: 'Has help been confirmed?',
    detail: 'SurfCom sends the incident to Ambulance. A read receipt only tells the operator the message was seen.',
    decision: 'I kept the request and its receipt together so the operator can check exactly what was sent.',
    state: 'Awaiting Ambulance', image: 'Chat window - ICEMS Incident no. L230215003', frame: 'request',
    alt: 'Message sent to Ambulance with a Seen receipt',
  },
  {
    label: 'Dispatch', time: '15:48', icon: Ambulance, route: 'Ambulance → SurfCom',
    title: 'What can I hand over?',
    detail: 'The log confirms an ambulance is on its way. SurfCom alerts the nearest club. The incident is still open.',
    decision: 'I put the dispatch time in Key Events. Would the next operator see the same update in the banner?',
    state: 'Ambulance en route', image: 'Chat window - ICEMS Incident no. L230215003', frame: 'dispatch',
    alt: 'Incoming confirmation that Ambulance is on its way, with a tracking link',
  },
];

export const sketchNotes = [
  { title: 'Capture the essentials', copy: 'I put caller type first so a radio call can prompt for channel and call sign.', image: 'Caller modes' },
  { title: 'Keep both sides in view', copy: 'I kept the log beside the form so an incoming reply stays visible while the operator edits.', image: 'Split view' },
  { title: 'Slow down at closure', copy: 'Closing archives the record and notifies units. I added a separate confirmation here.', image: 'Close Incident Confirm' },
];

// Layout comparison reconstructed from the log and the post-testing recap.
// The paths describe the actions in each sketch, not measured task times.
export const dispatchLayouts = [
  {
    id: 'A', title: 'Log below the form', path: 'Scroll down → Read → Scroll back',
    note: 'The form gets the full width. Checking a reply takes the operator away from the field they were editing.',
    alt: 'A long form with the latest reply below the fold and a return arrow',
  },
  {
    id: 'B', title: 'Log beside the form', path: 'Scan the thread → Find the reply',
    note: 'A split view keeps the form visible. A newer message can still bury the dispatch reply.',
    alt: 'A split workspace with the dispatch reply buried in a message thread',
  },
  {
    id: 'C', title: 'Pin the confirmed state', path: 'Check status and time',
    note: 'I’d trade one row of form space for a pinned status. The operator can still check the original reply beside it.',
    alt: 'A pinned ambulance status and timeline above the form and log',
  },
];

export const workspaceViews = [
  {
    stage: 'Earlier layout', title: 'A full-width form', image: 'View Incident Details',
    alt: 'The message log begins underneath the incident form',
    note: 'The location fields have plenty of room, but the operator has to look below the form to find the latest reply.',
  },
  {
    stage: 'Post-testing prototype', title: 'A shared workspace', image: 'Split view',
    alt: 'A message thread alongside the incident details with a pinned status above',
    note: 'I gave up some field width to keep replies in view. I also pinned the status above the form so a handover could start there.',
  },
];

// Replay the two timestamps in the prototype. The last delivery is a
// hypothetical duplicate to illustrate the proposed late-message behaviour.
const acknowledgement = {
  time: '15:47', status: 'Dispatch pending',
  summary: 'Ambulance service notified. No unit confirmed yet.',
} as const;

export const handoverSteps = [
  {
    ...acknowledgement, label: 'Acknowledged',
    reason: 'I’d show dispatch as pending until the ambulance service confirms a unit is on its way.',
  },
  {
    label: 'Dispatched', time: '15:48', status: 'Ambulance en route',
    summary: 'A unit is on its way to Bondi Beach. The incident remains open.',
    reason: 'I’d use the same dispatch record to update the banner and the shift handover together.',
  },
  {
    ...acknowledgement, label: 'Late reply',
    reason: 'If a 15:47 reply arrives late, I’d log it but keep the 15:48 dispatch pinned in both views.',
  },
] as const;

// Elapsed playback time in the original ICEMS recording, not incident timestamps.
export const walkthroughCues = [
  { start: 0, label: 'Alert' },
  { start: 21, label: 'Details' },
  { start: 27, label: 'Log' },
  { start: 50, label: 'Chat' },
];

export const productViews = {
  queue: {
    title: 'ICEMS summary', image: 'View ICEMS Summary', width: 7748, height: 4160,
    alt: 'Full ICEMS incident table with priority, status, service and a chat action for each row',
  },
  chat: {
    title: 'Incident chat', image: responseSteps[3].image, width: 2332, height: 3292,
    alt: 'Incident L230215003 with a Seen receipt and a separate reply confirming an ambulance is on its way',
  },
  workspace: {
    title: 'Incident workspace', image: 'Split view', width: 2148, height: 1624,
    alt: 'Incident form alongside the agency thread and key events for the same incident',
  },
};
