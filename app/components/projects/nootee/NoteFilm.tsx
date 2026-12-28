import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play } from 'lucide-react';
import type { Playback } from '../../../data/nootee-prototype';
import { noteViews } from '../../../data/nootee-screens';
import { NoteDisplay } from './NoteDisplays';

const lecture = noteViews.find(view => view.name === 'Lecture notes')!;

export function NoteFilm({ film, title }: {film: Playback; title: string}) {
  const player = useRef<HTMLVideoElement>(null);
  const manualPause = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [step, setStep] = useState(0);
  const poster = '/nootee/previews/' + film.poster + '.webp';
  const src = '/nootee/playback/' + film.id + '.mp4';

  useEffect(() => {
    const clip = player.current;
    if (!clip || failed) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function update() {
      if (!clip) return;
      if (document.hidden || !visible || motion.matches || manualPause.current) clip.pause();
      else void clip.play().catch(() => { /* Low power mode can require manual play. */ });
    }
    function fullscreen() {
      if (clip) clip.controls = document.fullscreenElement === clip;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .35;
      if (!document.fullscreenElement) update();
    }, {threshold:[0,.35]});
    observer.observe(clip);
    document.addEventListener('visibilitychange', update);
    document.addEventListener('fullscreenchange', fullscreen);
    motion.addEventListener('change', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      document.removeEventListener('fullscreenchange', fullscreen);
      motion.removeEventListener('change', update);
      clip.pause();
    };
  }, [failed]);

  function toggle() {
    const clip = player.current;
    if (!clip) return;
    manualPause.current = !clip.paused;
    if (clip.paused) void clip.play().catch(() => { if (clip.error) setFailed(true); });
    else clip.pause();
  }

  function enlarge() {
    const clip = player.current as (HTMLVideoElement & {webkitEnterFullscreen?: () => void}) | null;
    if (!clip) return;
    const open = () => window.open(clip.src,'_blank','noopener');
    if (clip.requestFullscreen) void clip.requestFullscreen().catch(open);
    else if (clip.webkitEnterFullscreen) clip.webkitEnterFullscreen();
    else open();
  }

  return <figure className="nt-film" data-case-motion="visual">
    <div className={film.id==='sync' ? 'device-stories nt-sync' : 'nt-film-frame'}>
      <video ref={player} muted playsInline loop preload="none" src={src} poster={poster}
        onTimeUpdate={event=>{
          const time = event.currentTarget.currentTime;
          setStep(Math.max(0,film.captions.findLastIndex(([offset])=>offset<=time)));
        }}
        onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)}
        aria-label={film.description}/>
      {film.id==='sync' && <div className="product-phone nt-phone" aria-hidden="true"><NoteDisplay view={lecture}/></div>}
    </div>
    <figcaption>
      {failed ? <a className="nt-link" href={src}>Open the {title} video</a> : <>
        <button type="button" aria-label={(playing?'Pause ':'Play ')+title+' video'} onClick={toggle}>
          {playing ? <Pause size={19}/> : <Play size={19}/>}
        </button>
        <span>{film.captions[step][1]}</span>
        <button type="button" aria-label={'Full screen '+title+' video'} onClick={enlarge}><Maximize2 size={18}/></button>
      </>}
    </figcaption>
  </figure>;
}
