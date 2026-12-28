'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { practice, toolkit } from '@/app/data/studio-practice';
import { practiceDrawings } from './studio/PracticeDrawings';

function ToolShelf() {
  return (
    <div className="tool-shelf">
      <h3>Tools &amp; delivery</h3>
      <ul>
        {toolkit.map(({ name, src, initials }, index) => (
          <li key={name} style={{ '--order': index } as CSSProperties}>
            <span aria-hidden="true" className="tool-mark" data-tool={name}>
              {src ? <Image unoptimized src={src} width={38} height={38} alt="" /> : initials}
            </span>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Yarn({ index }: { index: number }) {
  // At the end of each row the connecting thread bends towards the row below.
  const paths = [
    'M0 40 Q32 62 48 36 C63 12 32 21 49 38 Q73 56 100 40',
    'M0 40 C46 -13 50 89 100 40',
    'M0 40 C26 28 40 61 64 39 Q78 24 100 40',
  ];
  const across = index === practice.length - 1
    ? 'M0 40 C40 60 44 7 29 20 S57 62 69 54 Q85 45 100 56'
    : paths[index % paths.length];
  return (
    <span className="practice-thread" aria-hidden="true">
      <svg className="across" viewBox="0 0 100 80" preserveAspectRatio="none">
        <path pathLength="1" d={across} />
      </svg>
      <svg className="bend" viewBox="0 0 64 100" preserveAspectRatio="none">
        <path pathLength="1" d="M0 0C42 -4 51 8 52 31S50 78 58 69 46 58 48 81Q49 102 0 100" />
      </svg>
    </span>
  );
}

export function SkillsSection() {
  const section = useRef<HTMLElement>(null);
  const [prompt, setPrompt] = useState<string | null>(null);
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute('data-visible', entry.isIntersecting);
        if (entry.isIntersecting) entry.target.setAttribute('data-entered', '');
      }
    }, { threshold: 0.18 });
    root.querySelectorAll('h2, .practice-map li, .tool-shelf').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="practice wrapper" id="skills" ref={section} aria-labelledby="practice-title"
      onKeyDown={e => { if (e.key === 'Escape') setPrompt(null); }}>
      <h2 id="practice-title">From the first question to the <em>final detail.
        <svg viewBox="0 0 192 16" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d="M3 10Q69 -1 186 6C197 9 90 9 45 15" />
        </svg>
      </em></h2>
      <h3 id="design-title">Product design</h3>
      <svg className="pencil-filter" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="practice-pencil" x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency=".33" numOctaves="3" result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <ul className="practice-map" aria-labelledby="design-title">
        {practice.map(({ id, skill, question, decision, support }, index) => {
          const Drawing = practiceDrawings[id];
          return (
            <li key={id} style={{ '--order': index } as CSSProperties}>
              <Yarn index={index} />
              <button type="button" aria-expanded={prompt === id} aria-controls={'prompt-' + id}
                onPointerEnter={e => { if (e.pointerType === 'mouse') setPrompt(id); }}
                onPointerLeave={e => { if (e.pointerType === 'mouse') setPrompt(null); }}
                onClick={() => setPrompt(current => current === id ? null : id)}
                onBlur={() => setPrompt(current => current === id ? null : current)}>
                <svg className="practice-art" viewBox="0 0 208 138" aria-hidden="true" fill="none">
                  <Drawing />
                </svg>
                <span>{skill}</span>
              </button>
              <span className="design-prompt" id={'prompt-' + id}>{question}</span>
              <div className="practice-notes">
                <p>{decision}</p>
                {support && (
                  <p className="practice-support">
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M8 4Q8.8 10.6 15 11Q9 12 8 18Q7 12.2 1.5 11Q7 10.5 8 4Z" />
                      <path d="M15 1Q15.5 4 18.5 4.5Q15.5 5 15 8Q14.5 5 11.5 4.5Q14.5 4 15 1Z" />
                    </svg>
                    {support}
                  </p>
                )}
              </div>
            </li>
          );
        })}
        <li className="practice-end" aria-hidden="true">
          <Image unoptimized src="/studio/cream-cat-yarn.webp" alt="" width={660} height={440} />
        </li>
      </ul>
      <ToolShelf />
    </section>
  );
}
