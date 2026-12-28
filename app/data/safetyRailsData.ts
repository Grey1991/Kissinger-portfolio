// The banner and event history are two parts of the same prototype.
export const handoverEvidence = [
  {
    id: 'banner', time: '15:47', title: 'Banner · Acknowledged',
    image: '/surfcom%20icems/last%20confirmed%20update.png',
    caption: 'The pinned update shows Ambulance acknowledged at 15:47.',
  },
  {
    id: 'history', time: '15:48', title: 'Event log · Dispatched',
    image: '/surfcom%20icems/Key%20events%20%2B%20latest%20status.png',
    caption: 'The same incident shows Dispatch at 15:48 in Key Events.',
  },
];

// Pair the original feedback designs with their workspaces for the comparison.
// The lightbox opens the unmodified component captures.
export const operatorDecisions = [
  {
    id: 'create', moment: 'After creation', action: 'Keep working',
    reason: 'I kept the queue visible and linked directly to the new incident.',
    workspace: 'View ICEMS Summary',
    image: '/surfcom%20icems/Light%20Toast.png',
    caption: 'Creation notice with a link to the new ICEMS incident.',
  },
  {
    id: 'close', moment: 'Before closure', action: 'Confirm first',
    reason: 'I added a final check because closing an incident also notifies every assigned unit.',
    workspace: 'View Incident Details',
    image: '/surfcom%20icems/Close%20Incident%20Confirm.png',
    caption: 'Close Incident confirmation explaining who will be notified, with Cancel and Close Incident actions.',
  },
];
