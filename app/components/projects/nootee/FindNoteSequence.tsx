import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { noteViews, type NoteView } from '../../../data/nootee-screens';
import { noteScreen } from '../../../data/nootee-study';
import { Detail } from '../DeviceStories';
import { NoteDisplay } from './NoteDisplays';

const study = noteViews.find(view => view.name === 'Study')!;
const filters = noteViews.find(view => view.name === 'Filters')!;

const steps = [
  { id:'folders', name:'Browse by folder', view:study, copy:'Open the menu and choose Study under My Folders.',
    detail:'nt-facets', box:[35,198,166,66] },
  { id:'dates', name:'Narrow a search', view:filters, copy:'Use the filter beside Search to choose a date range.',
    detail:'nt-dates', box:[254,154,134,75] },
  { id:'match', name:'Recognise the note', view:study, copy:'Read the first few lines before opening Lecture Notes.',
    detail:'nt-match', box:[256,95,144,59] },
] satisfies {id:string;name:string;view:NoteView;copy:string;detail:string;box:[number,number,number,number]}[];

export function FindNoteSequence() {
  const board = useRef<HTMLDivElement>(null);
  const [step, show] = useState(0);
  const [running, play] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = board.current;
    if (!target) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => play(!motion.matches);
    syncPreference();
    let inView = false;
    const syncVisibility = () => setVisible(!document.hidden && inView);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .35;
      syncVisibility();
    }, {threshold:[0,.35]});
    observer.observe(target);
    motion.addEventListener('change',syncPreference);
    document.addEventListener('visibilitychange',syncVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change',syncPreference);
      document.removeEventListener('visibilitychange',syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || !running) return;
    const timer = window.setInterval(()=>show(n=>(n+1)%steps.length),3900);
    return () => window.clearInterval(timer);
  }, [visible,running]);

  return <figure className="nt-finding-note" data-case-motion="visual" data-step={steps[step].id}>
    <div className="nt-board" ref={board} aria-hidden="true">
      <div className="product-phone nt-phone">
        {steps.map(({id,view},i)=>
          <div className="nt-moment" key={id} data-active={i===step} data-state={id}>
            <NoteDisplay view={view} foldersOpen={id==='folders'}/>
          </div>)}
      </div>
      {steps.map(({id,detail,view,box})=>
        <Detail key={id} className={detail} src={noteScreen(view.src)} box={box}/>)}
    </div>
    <button type="button" className="nt-sequence-control" onClick={()=>play(!running)}
      aria-label={running?'Pause phone walkthrough':'Play phone walkthrough'}>
      {running?<Pause size={18}/>:<Play size={18}/>}
    </button>
    <div className="nt-annotations">
      {steps.map(({id,name,copy},i)=>
        <div key={id}>
          <strong><button type="button" aria-pressed={i===step} onClick={()=>{show(i);play(false)}}>
            <b>{i+1}</b>{name}
          </button></strong>
          <p>{copy}</p>
        </div>)}
    </div>
  </figure>;
}
