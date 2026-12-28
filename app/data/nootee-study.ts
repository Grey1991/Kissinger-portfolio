import { BookOpen, BriefcaseBusiness, House, Search, PanelsTopLeft, NotebookPen, FolderOpen, History, Frown, Meh, Smile, CircleHelp } from 'lucide-react';

export const noteScreen = (name: string) => '/nootee/nootee hi-fi/' + name + '.png';
export type InspectNote = (src: string) => void;
export type StudyData = {
  "final-ui": { title: string; content: string };
  survey: { surveyTabs: { label: string; images: string[] }[] };
  interview: { messages: { type: string; text: string }[] };
  'personas-journey': { images: {src: string}[] };
  'empathy-map': { src: string };
  swot: { src: string };
  flow: { flows: { title: string; src: string }[] };
  features: { interactiveFeatures: {title: string; image: string}[] };
};

// Primary purpose, one answer per participant. Segment preferences are rankings.
export const surveyGroups = [
  { label: 'Study', count: 8, handwriting: 5, icon: BookOpen, issue: 'Poor organisation ranked second among frustrations. Text and images were the most requested formats.' },
  { label: 'Work', count: 4, handwriting: 0, icon: BriefcaseBusiness, issue: 'Switching devices and waiting for notes to open got in the way at work.' },
  { label: 'Personal use', count: 4, handwriting: 2, icon: House, issue: 'A phone was the first choice for everyday notes. Price was the biggest frustration.' },
];

export const greyJourney = [
  { name: 'Explore', icon: Search, mood: 'Unsure', face: CircleHelp, y: 17, pain: 'Too many similar tools.', need: 'See the main tasks up front.' },
  { name: 'Compare', icon: PanelsTopLeft, mood: 'Frustrated', face: Frown, y: 48, pain: 'Hard to judge a tool before paying.', need: 'Try a familiar task first.' },
  { name: 'Capture', icon: NotebookPen, mood: 'Neutral', face: Meh, y: 31, pain: 'Setup interrupts a meeting.', need: 'Start with a blank note.' },
  { name: 'Organise', icon: FolderOpen, mood: 'Neutral', face: Meh, y: 31, pain: 'Fragments pile up.', need: 'Add a folder or label later.' },
  { name: 'Review', icon: History, mood: 'Relieved', face: Smile, y: 8, pain: 'The title slips his mind.', need: 'Search for words from the note.' },
];

// Left edges of the two laptop columns in the original wireframe sheet.
// The detail windows use the same 720 × 512 coordinate system as NoteDisplay.
export const drafts = [
  { name: 'Dashboard', screen: 'Dashboard', x: 12, y: 310, detail: [32,105,174,69],
    caption: 'I kept the three ways to start a note in the sidebar.' },
  { name: 'Quick Notes', screen: 'Quick Notes', x: 541, y: 623, detail: [267,112,245,51],
    caption: 'I kept formatting above the page so it stays within reach as the note grows.' },
  { name: 'Study', screen: 'Study', x: 12, y: 623, detail: [256,95,144,59],
    caption: 'A title and a short preview help distinguish similar notes.' },
  { name: 'Search filters', screen: 'filter', x: 541, y: 310, detail: [242,22,296,48],
    caption: 'I kept date filters inside search so the calendar only appears when needed.' },
] satisfies {name: string; screen: string; x: number; y: number; detail: [number, number, number, number]; caption: string}[];

export const paths = [
  { name: 'Capture a thought', start: 'Home', branches: [
    { label: 'Quick Notes', routes: [['Start writing'], ['Save', 'Folder or label']] },
    { label: 'To-do List', routes: [['Add a task']] },
    { label: 'General Notes', routes: [['Toolbar', 'Insert media'], ['Templates', 'Class notes']] },
  ] },
  { name: 'Find it again', start: 'Home', branches: [
    { label: 'Search', routes: [['Enter a phrase'], ['Filter', 'Date, folder or label']] },
    { label: 'My Folders', routes: [['Study', 'Lecture Notes'], ['Work', 'Meeting notes']] },
  ] },
];

// Pixel windows within the original feature sheets, before display scaling.
export const controlDetails = [
  { index: 0, width: 373, crop: [80, 137, 196, 28], name: 'Shortcuts', caption: 'Customise keyboard shortcuts in Settings.' },
  { index: 5, width: 215, crop: [66, 39, 116, 38], name: 'Templates', caption: 'Start with a class or meeting template, or upload your own.' },
  { index: 2, width: 358, crop: [71, 159, 189, 30], name: 'Cloud sync', caption: 'A switch in Save shows when sync is off.' },
  { index: 4, width: 206, crop: [35, 212, 150, 69], name: 'Sharing', caption: 'Saved groups sit above the invite link so a whole class can join at once.' },
];
