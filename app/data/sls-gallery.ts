import { editProfile } from './sls-research';

export const slsGallery = [
  {
    id: 'account-access',
    label: 'Account & Access',
    screenshots: [
      { src: '/slshub/Selected Screens /2FA Verification. png.png', caption: '2FA Verification' },
      { src: '/slshub/Selected Screens /Change Password.png', caption: 'Change Password' },
      { src: editProfile, caption: 'My Details (Member)' },
      { src: '/slshub/Selected Screens /My Details(Non-Member).png', caption: 'My Details (Non-member)' }
    ]
  },
  {
    id: 'membership-transactions',
    label: 'Membership Transactions',
    screenshots: [
      { src: '/slshub/Selected Screens /Manage Family Group.png', caption: 'Manage Family Group' },
      { src: '/slshub/Selected Screens /Manage Organisation.png', caption: 'Manage Organisation' }
    ]
  },
  {
    id: 'forms-submissions',
    label: 'Forms & Submissions',
    screenshots: [
      { src: '/slshub/Selected Screens /Submit a Form.png', caption: 'Submit a Form' },
      { src: '/slshub/Selected Screens /TAF Re-Endorsement.png', caption: 'TAF Re-endorsement' },
      { src: '/slshub/Selected Screens /National Medal.png', caption: 'National Medal' },
      { src: '/slshub/Selected Screens /TAF Long Service Award.png', caption: 'TAF Long Service Award' }
    ]
  },
  {
    id: 'patrols-tracker',
    label: 'Patrols & Nipper Tracker',
    screenshots: [
      { src: '/slshub/Selected Screens /Nipper Award Approval.png', caption: 'Nipper Award Approval' },
      { src: '/slshub/Selected Screens /Session Check-in.png', caption: 'Session Check-in' },
      { src: '/slshub/Selected Screens /RFID:NFC Check-in:out.png', caption: 'RFID/NFC Check-in/out' },
      { src: '/slshub/Selected Screens /Upcoming Patrols.png', caption: 'Upcoming Patrols' },
      { src: '/slshub/Selected Screens /Patrol Substitutes Needed.png', caption: 'Patrol Substitutes Needed' }
    ]
  },
  {
    id: 'records-history',
    label: 'Records & History',
    screenshots: [
      { src: '/slshub/Selected Screens /Requests Log.png', caption: 'Requests Log' },
      { src: '/slshub/Selected Screens /Status Change Log.png', caption: 'Status Change Log' }
    ]
  },
  {
    id: 'admin-governance',
    label: 'Admin & Governance',
    screenshots: [
      { src: '/slshub/Selected Screens /Find User.png', caption: 'Find User' },
      { src: '/slshub/Selected Screens /User Permissions.png', caption: 'User Permissions' },
      { src: '/slshub/Selected Screens /Process Forms.png', caption: 'Process Forms' },
      { src: '/slshub/Selected Screens /TAF Setting.png', caption: 'TAF Settings' },
      { src: '/slshub/Selected Screens /SEMS Report.png', caption: 'SEMS Report' }
    ]
  }];

export const deviceExamples = [
  { title: 'Member dashboard', phone: 'Mobile Flow', desktop: 'Desktop Dashboard', caption: 'Same workflow across breakpoints: layout reflows without losing critical actions.' },
  { title: 'Manage offers', phone: 'Mobile Modal', desktop: 'Desktop Table', caption: 'Modal behaviour on small screens & consistent contrast in data tables.' },
  { title: 'Profile details', phone: 'Mobile Form', desktop: 'Desktop Form', caption: 'Form layouts adapt across viewports while maintaining field hierarchy and validation clarity.' },
];
