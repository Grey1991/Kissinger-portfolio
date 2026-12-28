import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Maximize2, Play, Pause } from 'lucide-react';
import { lunch, screenNames, type LunchProps } from '../../../data/jrfood';
import Lightbox from '../../Lightbox';
import { PortfolioImage } from '../../ui/PortfolioImage';

type GalleryProps = Pick<LunchProps,'onLightboxChange'> & {
  images: string[];
  labels: string[];
  video?: string;
};

function Walkthrough({src, active}: {src:string; active:boolean}) {
  const ref = useRef<HTMLVideoElement>(null);
  const manualPause = useRef(false);
  const [error, setError] = useState(false);

  useEffect(()=>{
    const video = ref.current;
    if (!video) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function update() {
      if (!video || document.fullscreenElement === video) return;
      if (!active || document.hidden || motion.matches) video.pause();
      else if (!manualPause.current) void video.play().catch(()=>{ /* Native controls remain available. */ });
    }
    update();
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return ()=>{
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  },[active]);

  return error ? <PortfolioImage className="jr-walkthrough" src={lunch.home} alt="JR Food Court home with restaurant search and Tables" sizes="300px"/> :
    <video className="jr-walkthrough" ref={ref} src={src} poster={lunch.home} controls muted playsInline loop preload="none"
      onError={()=>setError(true)} onPlay={()=>{manualPause.current=false}}
      onPause={()=>{if(active && !document.hidden) manualPause.current = true}}
      aria-label="JR Food Court prototype showing a Mini Hot Pot order, table 6, payment and order status"/>;
}

function Gallery({images, labels, video, onLightboxChange}: GalleryProps) {
  const root = useRef<HTMLDivElement>(null);
  const [selected, select] = useState<number | null>(null);
  const [paused, pause] = useState(false);
  const [visible, show] = useState(false);
  const [columns, setColumns] = useState(4);
  const name = video ? 'screens' : 'wireframes';

  useEffect(()=>{
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry])=>show(entry.isIntersecting), {threshold:0.12});
    observer.observe(node);
    return ()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    const node = root.current;
    if (!node || video) return;
    const resize = new ResizeObserver(([entry])=>setColumns(entry.contentRect.width <= 540 ? 2 : 4));
    resize.observe(node);
    return ()=>resize.disconnect();
  },[video]);

  function open(index: number | null) {
    select(index);
    onLightboxChange(index !== null);
  }

  function track(column: number, stride: number) {
    const items = images.map((src,index)=>({src,index})).filter(({index})=>index%stride===column);
    return <div className="jr-band" key={column}>
      {[0,1].map(copy=><div className="jr-run" key={copy} aria-hidden={copy===1}>
        {items.map(({src,index})=>
          <button type="button" key={src} tabIndex={-1} aria-label={'Enlarge '+labels[index]} onClick={()=>open(index)}>
            <PortfolioImage src={src} original={!video} sizes="(max-width: 600px) 142px, 215px"
              alt={labels[index]} loading={video?'lazy':'eager'}/>
          </button>)}
      </div>)}
    </div>;
  }

  const active = visible && selected === null;
  return <div className={'jr-gallery jr-'+name} ref={root} data-running={active&&!paused} data-case-motion="visual">
    <header>
      <div>
        <h3>{video?'Prototype Walkthrough':'Wireframing'}</h3>
        <p>{video ? 'Choose a dish, book table 6 and check the order status.' :
          'I mapped out 16 screens to check when to ask about seating and when to go straight to payment.'}</p>
      </div>
      <div className="jr-gallery-tools">
        <button type="button" aria-label={(paused?'Resume ':'Pause ')+name} onClick={()=>pause(!paused)}>
          {paused ? <Play size={18}/> : <Pause size={18}/>}
        </button>
        <button type="button" aria-label={'View all '+images.length+' '+name} onClick={()=>open(0)}><Maximize2 size={18}/></button>
      </div>
    </header>
    <div className="jr-stage" id={video?'outcomes-video':'lowfi-carousel'}>
      <div className="jr-runs" style={{'--columns':columns} as CSSProperties}>
        {video ? track(0,1) : Array.from({length:columns},(_,i)=>track(i,columns))}
      </div>
      {video && <Walkthrough src={video} active={active && !paused}/>}
    </div>
    {selected!==null && <Lightbox images={images} inspectWidth={540} currentIndex={selected} alt={labels[selected]} isOpen
      onClose={()=>open(null)} onNext={()=>select((selected+1)%images.length)}
      onPrev={()=>select((selected+images.length-1)%images.length)}/>}
  </div>;
}

export function Wireframes({data, onLightboxChange}: LunchProps) {
  const steps = data['lowfi-carousel'].steps;
  return <Gallery images={steps.map(step=>step.image)} labels={steps.map(step=>step.title+' — '+step.text)}
    onLightboxChange={onLightboxChange}/>;
}

export function Prototype({data, onLightboxChange}: LunchProps) {
  return <Gallery images={data['final-polish-gallery'].images} labels={screenNames}
    video={data['outcomes-video'].src} onLightboxChange={onLightboxChange}/>;
}
