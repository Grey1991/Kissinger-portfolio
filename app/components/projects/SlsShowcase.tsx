'use client';

import { useState } from 'react';
import { KeyRound, UsersRound, ClipboardList, LifeBuoy, History, ShieldCheck, ArrowLeft, ArrowRight, Sun, Moon } from 'lucide-react';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { deviceExamples, slsGallery } from '../../data/sls-gallery';
import { PortfolioImage } from '../ui/PortfolioImage';

type Props = { onInspect: (src: string) => void };

const categories = [KeyRound, UsersRound, ClipboardList, LifeBuoy, History, ShieldCheck];
const screenCount = slsGallery.reduce((sum, group) => sum + group.screenshots.length, 0);

export function SlsGallery({ onInspect }: Props) {
  const [category, setCategory] = useState(0);
  const [index, setIndex] = useState(0);
  const group = slsGallery[category];
  const shots = group.screenshots;
  const current = shots[index];

  function select(next: number) {
    if (category !== next) {
      setCategory(next);
      setIndex(0);
    }
  }

  function move(step: number) {
    setIndex((index + step + shots.length) % shots.length);
  }

  return <div className="hub-gallery">
    <p>Explore how the portal handles rules, transactions and day-to-day tasks across {slsGallery.length} workflows and {screenCount} screens.</p>
    <div className="hub-browser">
      <div className="hub-categories" role="group" aria-label="Choose a workflow">
        {slsGallery.map(({ id, label, screenshots }, i) => {
          const Icon = categories[i];
          return <button type="button" key={id} aria-pressed={category === i} onClick={() => select(i)}>
            <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
            <span>{label}</span><small>{screenshots.length}</small>
          </button>;
        })}
      </div>
      <div className="hub-viewer" role="group" aria-label={group.label}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        <button className="hub-feature" type="button" aria-label={'Enlarge ' + current.caption} onClick={() => onInspect(current.src)}>
          <PortfolioImage key={current.src} src={current.src} alt={current.caption} loading="eager" sizes="(min-width: 960px) 670px, 94vw" />
          <EnlargeIcon />
        </button>
        <div className="hub-strip" role="group" aria-label="Screen previews">
          {shots.map(({ src, caption }, i) => (
            <button key={src} type="button" aria-label={caption} title={caption} aria-pressed={index === i} onClick={() => setIndex(i)}>
              <PortfolioImage src={src} alt="" sizes="100px" />
            </button>
          ))}
        </div>
        <div className="hub-controls">
          <span aria-live="polite" aria-atomic="true"><small>{index + 1} / {shots.length}</small>{current.caption}</span>
          <button type="button" aria-label="Previous screen" onClick={() => move(-1)}><ArrowLeft size={17} /></button>
          <button type="button" aria-label="Next screen" onClick={() => move(1)}><ArrowRight size={17} /></button>
        </div>
      </div>
    </div>
  </div>;
}

export function SlsDevices({ onInspect }: Props) {
  return <>
    <div className="hub-device-intro">
      {/* Description */}
      <div>
        <p className="text-slate-400 text-base leading-relaxed mb-4">
          I designed for real-world constraints, ensuring key workflows (Forms, Rosters) remain usable on mobile devices. I also implemented a full Dark Mode system to align with modern platform expectations.
        </p>
      </div>
      <ul className="hub-specs">
        <li>Breakpoints: Desktop/Tablet/Mobile</li>
        <li>Patterns: Forms · Tables · Modals</li>
        <li>WCAG AA Contrast</li>
      </ul>
    </div>
    {deviceExamples.map(({ title, phone, desktop, caption }) => <figure key={phone} className="hub-comparison">
      <figcaption><strong>{title}</strong><span>{caption}</span></figcaption>
      <div className="hub-pair">
        {['Light', 'Dark'].map(mode => (
          <div key={mode} data-theme={mode}>
            <span>{mode === 'Light' ? <Sun size={15} /> : <Moon size={15} />}{mode} mode</span>
            <div className="hub-devices">
              {[phone, desktop].map(name => {
                const gap = name === 'Desktop Dashboard' ? '' : ' ';
                const slug = name.replace('Desktop Dashboard', 'Dashboard').toLowerCase().replaceAll(' ', '-');
                const dark = mode === 'Dark';
                const asset = `/studio/sls-${slug}-${dark ? 'contrast' : 'light'}`;
                const src = dark ? `${asset}.png` : `/slshub/${name}${gap}(Light).png`;
                const preview = `${asset}.webp`;
                return <button key={src} type="button" onClick={() => onInspect(src)}>
                  <PortfolioImage src={preview} original alt={`${name} ${mode} Mode`} />
                </button>;
              })}
            </div>
          </div>
        ))}
      </div>
    </figure>)}
  </>;
}
