import { useRef, useState } from 'react';
import { Maximize2, Pause, Play } from 'lucide-react';
import { noteScreen, type InspectNote, type StudyData } from '../../../data/nootee-study';
import { noteViews } from '../../../data/nootee-screens';
import { PortfolioImage } from '../../ui/PortfolioImage';
import { NoteDisplay } from './NoteDisplays';
import { NoteLaptop } from './NoteLaptop';

function DeviceRow({ laptop = false, inspect }: { laptop?: boolean; inspect?: InspectNote }) {
  const [index, select] = useState(() => noteViews.findIndex(v => v.name === (laptop ? 'Dashboard' : 'Study')));
  const gesture = useRef<{x: number; y: number; slide: number} | null>(null);
  const move = (step: number) => select(i => (i + step + noteViews.length) % noteViews.length);

  return <figure className={laptop ? 'nt-row nt-laptop' : 'nt-row nt-phone'} data-case-motion="visual">
    <div className="nt-stage" role="slider" tabIndex={0}
      aria-label={laptop ? 'Laptop screens' : 'Mobile screens'} aria-valuetext={noteViews[index].name}
      aria-valuemin={1} aria-valuemax={noteViews.length} aria-valuenow={index + 1}
      onKeyDown={event => {
        switch (event.key) {
          case 'Home': select(0); break;
          case 'End': select(noteViews.length - 1); break;
          case 'ArrowLeft': case 'ArrowDown': move(-1); break;
          case 'ArrowRight': case 'ArrowUp': move(1); break;
          default: return;
        }
        event.preventDefault();
      }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        const target = (event.target as Element).closest<HTMLElement>('.nt-glass');
        if (!target) return;
        gesture.current = {x: event.clientX, y: event.clientY, slide: noteViews.findIndex(v => v.name === target.dataset.view)};
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerCancel={() => {gesture.current = null}}
      onPointerUp={event => {
        const start = gesture.current;
        if (!start || !event.isPrimary) return;
        gesture.current = null;
        const dx = event.clientX - start.x;
        if (Math.abs(event.clientY - start.y) > Math.max(10, Math.abs(dx))) return;
        if (Math.abs(dx) > 28) move(dx < 0 ? 1 : -1);
        else if (start.slide === index) move(1);
        else if (start.slide >= 0) select(start.slide);
      }}>
      <div className="nt-window" aria-hidden="true">
        <div className="nt-reel">
          {[0,1].map(copy => <div className="nt-sequence" key={copy}>
            {noteViews.map(item => <NoteDisplay key={item.name} laptop={laptop} view={item}/>)}
          </div>)}
        </div>
      </div>
      {laptop ? <NoteLaptop src={noteScreen(noteViews[index].src)} name={noteViews[index].name}/> :
        <div className="nt-hand" aria-hidden="true">
          <PortfolioImage className="nt-frame" src="/nootee/phone-in-hand.png" alt="" loading="eager" sizes="480px"/>
          <NoteDisplay key={index} view={noteViews[index]}/>
        </div>}
    </div>
    {laptop && inspect && <button className="nt-original" type="button"
      aria-label={'Enlarge original '+noteViews[index].name+' design'}
      onClick={()=>inspect(noteScreen(noteViews[index].src))}><Maximize2 size={20}/></button>}
  </figure>;
}

export function NoteScreens({data, inspect}: {data:StudyData; inspect:InspectNote}) {
  const [paused, setPaused] = useState(false);
  return <div className="nt-study nt-final" data-paused={paused}>
    <header data-case-motion="copy">
      <p>{data['final-ui'].content}</p>
      <button type="button" onClick={()=>setPaused(!paused)} aria-label={paused?'Play background screens':'Pause background screens'}>
        {paused ? <Play size={19}/> : <Pause size={19}/>}
      </button>
    </header>
    <div className="device-stories nt-devices">
      <DeviceRow/>
      <DeviceRow laptop inspect={inspect}/>
    </div>
  </div>;
}
