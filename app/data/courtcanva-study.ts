import { Building2, House, PanelsTopLeft } from 'lucide-react';

export const courtTasks = [
  { icon: Building2, who: 'Court owners', task: 'Compare surfaces for an existing court.' },
  { icon: PanelsTopLeft, who: 'Facility managers', task: 'Check how several sports share one layout.' },
  { icon: House, who: 'Homeowners', task: 'Fit a private court into a backyard and a budget.' },
];

export const courtDecisions = [
  {
    title: 'Finding the right tool',
    focus: 'palette',
    finding: 'A darker background made the toolbar stand out, but people still had to recognise each icon. I added labels and kept every tool in a fixed position.',
    original: { src: '/courtcanva/3D Preview Access Button.png', alt: 'Basketball court with tools across the top, left and bottom', caption: 'A mix of side tabs and small icons above the court.' },
    revised: { src: '/courtcanva/v2/editor.png', alt: 'Version 2 with Colors selected on the dark rail and a palette alongside', caption: 'Selecting Colors reveals the palette beside it. The other tools stay in place.' },
  },
  {
    title: 'Checking the layout in 3D',
    focus: 'view',
    finding: 'I replaced the separate preview with a view switch. The tilted court shows how the markings fit together. Material finish still needs a separate check.',
    original: { src: '/courtcanva/3D Preview popup.png', alt: 'The original 3D preview opens in a separate window over the court', caption: 'A pop-up covers the editor until the user closes it.' },
    revised: { src: '/courtcanva/v2/angle.png', alt: 'The 3D View control is active with size sliders and the current estimate still visible', caption: 'The highlighted 3D View button confirms the mode while size and cost stay visible.' },
  },
];

export const studioPath = '/courtcanva/v2/';
