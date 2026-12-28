import { trials } from '../../../data/nootee-prototype';
import { NoteFilm } from './NoteFilm';

export function NoteTasks() {
  return <div className="nt-study">
    <h3 className="case-study-heading">Three usability checks</h3>
    <p className="story-lead">Prototype walkthroughs based on the original NooTee screens.</p>
    <div className="nt-trials">
      {trials.map(({label, icon:Icon, check, explanation, film}) =>
        <section key={label}>
          <div className="nt-test-copy" data-case-motion="copy">
            <strong><Icon size={17}/>{label}</strong>
            <h4>{check}</h4>
            <p>{explanation}</p>
          </div>
          <NoteFilm film={film} title={label}/>
        </section>)}
    </div>
  </div>;
}
