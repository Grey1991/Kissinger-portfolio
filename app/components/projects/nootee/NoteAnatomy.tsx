import { noteScreen } from '../../../data/nootee-study';
import { Detail } from '../DeviceStories';
import { FindNoteSequence } from './FindNoteSequence';
import { NoteLaptop } from './NoteLaptop';

const saveScreen = noteScreen('Lecture Notes--Save');

export function NoteAnatomy() {
  return <div className="device-stories nt-anatomy">
    <figure className="nt-writing" data-case-motion="visual">
      <div className="nt-board" aria-hidden="true">
        <NoteLaptop src={saveScreen} name="Lecture notes"/>
        <Detail className="nt-quick" src={saveScreen} preview box={[34,105,170,67]}/>
        <Detail className="nt-save" src={saveScreen} box={[544,73,122,42]}/>
        <Detail className="nt-pencil" src={saveScreen} box={[269,112,173,24]}/>
      </div>
      <div className="nt-annotations">
        <div><strong>Switch note types</strong>
          <p>Start a task list from the editor without going back to the dashboard.</p></div>
        <div><strong>File it later</strong>
          <p>Open Save to choose a folder and add a topic label.</p></div>
        <div><strong>Keep the page in view</strong>
          <p>The folder, date and media tools stay beside the open note.</p></div>
      </div>
    </figure>
    <FindNoteSequence/>
  </div>;
}
