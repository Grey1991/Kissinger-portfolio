'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { productViews, surfScreen, walkthroughCues } from '../../data/surfcom-study';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
import '../../styles/surfcom-product.css';

type Section = { src: string; title: string; caption: string };
type Inspect = (src: string) => void;

function Walkthrough({ section }: { section: Section }) {
  const player = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let resume = true;
    let visible = false;
    function sync() {
      if (visible && resume && !motion.matches) video?.play().catch(() => {});
      if (!visible || motion.matches) video?.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (visible && !motion.matches) resume = !video.paused;
      visible = entry.intersectionRatio >= 0.4;
      sync();
    }, { threshold: 0.4 });
    observer.observe(video);
    motion.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
    };
  }, []);

  return <figure className="sc-film">
    <div className="sc-stage-film">
      <div className="sc-wings" aria-hidden="true">
        {['View Incidents Summary', 'View Message Log 2'].map(name =>
          <PortfolioImage key={name} src={surfScreen(name)} alt="" sizes="48vw"/>)}
      </div>
      <video ref={player} src={section.src} controls playsInline muted loop preload="metadata"
      aria-label={section.caption} onTimeUpdate={event => {
        const time = event.currentTarget.currentTime;
        setActive(walkthroughCues.filter(cue => cue.start <= time).length - 1);
      }}/>
    </div>
    <figcaption>
      <strong>{section.title}<small>Original flow</small></strong>
      <div className="sc-cues" role="group" aria-label="Jump to a moment in the recording">
        {walkthroughCues.map(({ label, start }, i) => <button key={label} type="button"
          aria-current={active === i ? 'time' : undefined}
          onClick={() => {
            const video = player.current;
            if (!video) return;
            setActive(i);
            video.currentTime = start;
            video.play().catch(() => {});
          }}>
          <time dateTime={'PT' + start + 'S'}>{Math.floor(start / 60)}:{String(start % 60).padStart(2, '0')}</time>
          {label}
        </button>)}
      </div>
    </figcaption>
  </figure>;
}

function ProductView({ view, onInspect }: { view: keyof typeof productViews; onInspect: Inspect }) {
  const item = productViews[view];
  const src = surfScreen(item.image);
  return <figure data-view={view}>
    <button className="sc-shot" type="button" aria-label={'Enlarge ' + item.title} onClick={() => onInspect(src)}>
      <span className="sc-print">
        <PortfolioImage original={view === 'workspace'} src={src} alt={item.alt} width={item.width} height={item.height}
          sizes={view === 'queue' ? '100vw' : '(max-width:740px) 94vw, 540px'}/>
      </span>
      <EnlargeIcon/>
    </button>
    <figcaption>
      <strong>{item.title}</strong>
      {view === 'workspace' && <button className="sc-form-link" type="button"
        onClick={() => onInspect(surfScreen('Structured capture'))}>
        View incident form <ArrowUpRight size={16} aria-hidden="true"/>
      </button>}
    </figcaption>
  </figure>;
}

export function SurfComProduct({ section, onInspect }: { section: Section; onInspect: Inspect }) {
  return <div className="sc-product">
    <Walkthrough section={section}/>
    <div className="sc-delivery">
      <ProductView view="queue" onInspect={onInspect}/>
      <ProductView view="workspace" onInspect={onInspect}/>
      <ProductView view="chat" onInspect={onInspect}/>
    </div>
  </div>;
}
