import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Maximize2, Pause, Play } from 'lucide-react';
import { courtDecisions, courtTasks, studioPath } from '../../data/courtcanva-study';
import { PortfolioImage } from '../ui/PortfolioImage';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import '../../styles/courtcanva.css';
import { CourtJourney, CourtProcess } from './CourtCanvaProcess';

type Inspect = { onInspect: (src: string) => void };
type Screen = { src: string; alt: string };
type Props = Inspect & { section: { id: string; title: string; images?: string[] } };

function ScreenButton({ src, alt, onInspect, thumbnail }: Screen & Inspect & { thumbnail?: boolean }) {
  const preview = thumbnail ? src.replace('/courtcanva/', '/courtcanva/thumbnails/').replace('.png', '.webp') : src;
  return <button className="cc-screen" type="button" onClick={() => onInspect(src)} aria-label={'Enlarge ' + alt}>
    <PortfolioImage original src={preview} alt={alt} />
    <EnlargeIcon />
  </button>;
}

function StudioRecording() {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function update() {
      if (!clip) return;
      if (!visible || motion.matches || document.hidden) clip.pause();
      else if (!userPaused.current) void clip.play().catch(() => {});
    }
    const syncControls = () => { clip.controls = document.fullscreenElement === clip; };
    document.addEventListener('fullscreenchange', syncControls);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .35;
      update();
    }, { threshold: [0, .35] });
    observer.observe(clip);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('fullscreenchange', syncControls);
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      clip.pause();
    };
  }, []);
  function toggle() {
    const clip = video.current;
    if (!clip) return;
    userPaused.current = !clip.paused;
    if (clip.paused) void clip.play().catch(() => setFailed(true));
    else clip.pause();
  }
  function enlarge() {
    const clip = video.current;
    if (!clip) return;
    if (clip.requestFullscreen) void clip.requestFullscreen().catch(() => window.open(clip.src, '_blank', 'noopener'));
    else window.open(clip.src, '_blank', 'noopener');
  }
  return <figure className="cc-film">
    <video ref={video} muted playsInline loop preload="metadata" poster={studioPath + 'editor.png'}
      src={studioPath + 'resize.mp4'} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => setFailed(true)} aria-label="Version 2 recording. The designer changes court length from 30 to 34 metres and switches to 3D." />
    <figcaption>
      {!failed && <button type="button" onClick={toggle} aria-label={playing ? 'Pause recording' : 'Play recording'}>
        {playing ? <Pause size={18}/> : <Play size={18}/>}
      </button>}
      <span>{failed ? 'Recording unavailable. View the steps in the PDF.' : 'Version 2 · Prototype recording'}</span>
      {!failed && <button type="button" onClick={enlarge} aria-label="Full screen recording"><Maximize2 size={17}/></button>}
    </figcaption>
  </figure>;
}

export function CourtCanvaStudy({ section: { id, title, images }, onInspect }: Props) {
  const heading = <h3 className="case-study-heading">{title}</h3>;
  if (id === 'court-research') return <div className="cc-research">
    {heading}
    <p className="story-lead">I used the client brief to identify what each buyer needed to check in the editor.</p>
    <ul className="cc-tasks">
      {courtTasks.map(({ icon: Icon, who, task }) => <li data-case-motion="card" key={who}>
        <Icon size={24} aria-hidden="true" strokeWidth={1.65} /><h4>{who}</h4><p>{task}</p>
      </li>)}
    </ul>
    <CourtJourney onInspect={onInspect}/>
  </div>;
  if (id === 'court-process') return <CourtProcess title={title} onInspect={onInspect}/>;
  if (id === 'court-studio') return <div className="cc-studio">
    <header>{heading}
      <a data-case-motion="copy" href={studioPath + 'CourtCanva-V2.pdf'} target="_blank" rel="noopener noreferrer">
        View V2 screens · PDF <ArrowUpRight size={16} aria-hidden="true"/>
      </a>
    </header>
    <p className="story-lead">In Version 2, I placed the size controls and estimate in one panel. Switch to 3D and both stay in place.</p>
    <StudioRecording />
  </div>;
  if (id === 'court-estimate') return <div className="cc-split cc-estimate">
    <div data-case-motion="copy">
      <span className="cc-label">Version 2 · From editor to cart</span>
      <h4>{title}</h4>
      <div className="cc-total">
        <span>30 × 18 m<strong>$24,300</strong></span>
        <ArrowRight size={20} aria-hidden="true"/>
        <span>34 × 18 m<strong>$27,540</strong></span>
      </div>
      <p>Four extra metres add 72 m² of tiles. At $45 per m², that’s $3,240 more. The cart keeps the new size, surface and estimate together for a final check.</p>
    </div>
    <figure><ScreenButton src={studioPath + 'review.png'} alt="Version 2 shopping cart showing the 34 by 18 metre court, Performance Tiles and $27,540 total" onInspect={onInspect}/></figure>
  </div>;
  if (id === 'court-comparison') return <div className="cc-comparison">
    {heading}

    {courtDecisions.map(({ title, focus, finding, original, revised }) => <article key={title}>
      <header data-case-motion="copy"><h4>{title}</h4><p>{finding}</p></header>
      <div className="cc-pair">
        {[original, revised].map(({ src, alt, caption }, index) => <figure key={src}>
          <span className="cc-label">{index ? 'Version 2' : 'Version 1'}</span>
          <ScreenButton src={src} alt={alt} onInspect={onInspect}/>
          <figcaption>
            {index === 1 && <span className="cc-detail" data-focus={focus} aria-hidden="true">
              <PortfolioImage original src={src} alt="" />
            </span>}
            {caption}
          </figcaption>
        </figure>)}
      </div>
    </article>)}
  </div>;
  if (id === 'originals') return <details className="cc-originals">
    <summary>Version 1 · All {images?.length} screens <ChevronDown size={18} aria-hidden="true" /></summary>
    <div>{images?.map(src => <ScreenButton thumbnail key={src} src={src} alt={src.split('/').pop()!.replace('.png', '')} onInspect={onInspect} />)}</div>
  </details>;
  if (id === 'reflection') return <div className="cc-reflection">
    {heading}
    <div>
      <article data-case-motion="copy">
        <h4>Make the first price trustworthy</h4>
        <p>In the prototype, Community Multi-Sport starts at $15,800 on the template card and opens at $24,300 in the editor. The buyer hasn’t changed a thing. I’d calculate both prices from the same dimensions and surface.</p>
      </article>
      <article data-case-motion="copy">
        <h4>Let buyers save before they commit</h4>
        <p>I tied saving a design to adding it to the cart. That works for someone ready to order, but a facility manager may still need approval. I’d let them name and save alternatives, then compare costs with their team.</p>
      </article>
      <p className="cc-takeaway" data-case-motion="copy">I’d change how I run design reviews. Given two saved courts, could a facility manager show a committee what the extra cost buys?</p>
    </div>
  </div>;
  return null;
}
