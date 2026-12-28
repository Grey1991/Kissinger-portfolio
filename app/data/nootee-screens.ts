// Both devices follow the same inventory. Names in src match the original XD exports.
export const noteViews = [
  { name: 'Landing', src: 'HomePage' },
  { name: 'Sign in', src: 'Sign in' },
  { name: 'Sign up', src: 'Sign up' },
  { name: 'Dashboard', src: 'Dashboard' },
  { name: 'Quick notes', src: 'Quick Notes' },
  { name: 'Templates', src: 'Lecture Notes--Templet List' },
  { name: 'To-do list', src: 'To do List' },
  { name: 'Lecture notes', src: 'Lecture Notes' },
  { name: 'Save', src: 'Lecture Notes--Save' },
  { name: 'Study', src: 'Study' },
  { name: 'Select notes', src: 'Study--Selected' },
  { name: 'Deselect notes', src: 'Study-- Deselected' },
  { name: 'Search', src: 'Search' },
  { name: 'Filters', src: 'filter' },
  { name: 'Invite', src: 'Lecture Notes--Invite User' },
  { name: 'Share', src: 'Lecture Notes--Share' },
  { name: 'Profile', src: 'Lecture Notes--Profile' },
  { name: 'Settings', src: 'Lecture Notes--Setting' },
] as const;

export type NoteView = typeof noteViews[number];
