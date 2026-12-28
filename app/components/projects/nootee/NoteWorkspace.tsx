import { studyFilm } from '../../../data/nootee-prototype';
import { NoteFilm } from './NoteFilm';

export function NoteWorkspace() {
  return <div className="nt-study">
    <h3 className="case-study-heading">One topic, three scattered notes</h3>
    <p className="story-lead">Students can write first and choose a folder or label when they save. Under Study, a lecture, a journal entry and an assignment list stay together even when their titles share no keywords.</p>
    <NoteFilm film={studyFilm} title="Study folder"/>
  </div>;
}
