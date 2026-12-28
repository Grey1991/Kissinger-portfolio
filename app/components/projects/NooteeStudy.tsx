import { NooteeJourney, NooteeResearch } from './NooteeResearch';
import { NooteeDecisions, NooteeProcess } from './NooteeDevelopment';
import { NoteWorkspace } from './nootee/NoteWorkspace';
import { NoteTasks } from './nootee/NoteTasks';
import { NoteScreens } from './nootee/NoteScreens';
import type { InspectNote, StudyData } from '../../data/nootee-study';
import '../../styles/nootee.css';
import '../../styles/nootee-prototype.css';
import '../../styles/nootee-screens.css';
import '../../styles/nootee-mobile.css';

const chapters = {
  research: NooteeResearch,
  'personas-journey': NooteeJourney,
  flow: NooteeProcess,
  features: NooteeDecisions,
  'note-mvp': NoteWorkspace,
  'note-tasks': NoteTasks,
  'final-ui': NoteScreens,
};

export function NooteeStudy({ section, onInspect }: {
  section: { id: keyof typeof chapters; data: StudyData }; onInspect: InspectNote;
}) {
  const Chapter = chapters[section.id];
  return <Chapter data={section.data} inspect={onInspect}/>;
}
