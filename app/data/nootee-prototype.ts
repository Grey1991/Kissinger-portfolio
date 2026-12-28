import { Files, Laptop, Search } from 'lucide-react';
import type { NoteView } from './nootee-screens';

export type Playback = {
  id: 'study' | 'retrieval' | 'sharing' | 'sync';
  poster: NoteView['src'];
  description: string;
  captions: [number, string][];
};

// Time offsets follow the cuts between the original XD exports, in seconds.
export const studyFilm: Playback = {
  id:'study', poster:'Study',
  description:'Save a lecture note in Study, view it alongside a journal and an assignment list, then reopen it.',
  captions:[
    [0, 'Open Save from Lecture Notes'],
    [2.1, 'Choose a folder or add a label'],
    [6.6, 'Open Study from My Folders'],
    [8.5, 'Compare three notes in one folder'],
    [15, 'Return to Lecture Notes'],
  ],
};

export const trials = [
  {
    icon: Search, label:'Retrieval', check:'What if I forget the title?',
    explanation:'A date range narrows the search. I also checked whether the list and the note still read clearly in greyscale.',
    film:{
      id:'retrieval', poster:'filter',
      description:'Open the date filters, then use Recent Searches to find Lecture Notes and review the study methods in greyscale.',
      captions:[[0,'Open search filters'],[1.91,'Check dates, folders and labels'],[6.55,'Revisit a recent search'],[8.55,'Read the note in greyscale']],
    },
  },
  {
    icon: Files, label:'Collaboration', check:'Who sees the next edit?',
    explanation:'I separated invitations from exports. Classmates can work on the same note or take away a copy.',
    film:{
      id:'sharing', poster:'Lecture Notes--Invite User',
      description:'Invite a group member or copy an invite link. The separate Share menu offers Export and Print.',
      captions:[[0,'Open invitations'],[1.87,'Choose a classmate'],[4.1,'Copy the invite link'],[6.51,'Open Share'],[7.53,'Export a separate copy']],
    },
  },
  {
    icon:Laptop, label:'Across devices', check:'Can I pick up where I left off?',
    explanation:'I put iCloud in Save so the sync setting is visible before switching devices. The yellow sticky note helps identify the same lecture on both screens.',
    film:{
      id:'sync', poster:'Lecture Notes',
      description:'Check the iCloud switch in Save, then compare the lecture title and the four study methods on both devices.',
      captions:[[0,'Open Save'],[1.94,'Check the iCloud setting'],[5.86,'Find the same lecture'],[8.1,'Compare the study methods']],
    },
  },
] satisfies {icon:typeof Search;label:string;check:string;explanation:string;film:Playback}[];
