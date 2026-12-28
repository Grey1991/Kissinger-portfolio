import type { StudyData } from './nootee-study';

export type ResearchSheet = {
  label: string;
  src: string;
  detail: string;
  rating?: number;
};

// Review frequency is the respondent's own 1–5 rating. The Study group has
// eight respondents in the summary, but only seven separate forms on file.
const reviews = [
  [4, 3, 3, 3, 1, 3, 3],
  [3, 3, 4, 5],
  [2, 2, 2, 3],
];

export function surveySheets(data: StudyData): ResearchSheet[] {
  const groups = data.survey.surveyTabs;
  return [
    { label:'All responses', src:'/nootee/nootee survey/Total statistics Note-Taking App Research Survey.png', detail:'16 people' },
    ...groups.map(({ label, images }) => ({label, src:images[0], detail:'Group results'})),
    ...groups.flatMap(({ label, images }, group) => images.slice(1).map((src,i) => ({
      label:label + ' ' + String(i + 1).padStart(2, '0'), src, rating:reviews[group]?.[i],
      detail:reviews[group]?.[i] ? 'Review frequency ' + reviews[group][i] + '/5' : 'Response',
    }))),
  ];
}

export function researchSheets(data: StudyData): ResearchSheet[] {
  const [persona, journey] = data['personas-journey'].images;
  return [
    { label:'Persona', src:persona.src, detail:'Grey, 31, takes notes for work and study.' },
    { label:'Empathy map', src:data['empathy-map'].src, detail:'Students spent time filing notes but still struggled to find a particular detail.' },
    { label:'Journey map', src:journey.src, detail:'A title alone is a poor clue when searching older notes.' },
    { label:'Notion analysis', src:data.swot.src, detail:'Setup slows down the first note. I kept Quick Notes one click away.' },
    { label:'Interview notes', src:'/nootee/interview.png', detail:'Grey jots down key points first and fills in details later.' },
  ];
}
