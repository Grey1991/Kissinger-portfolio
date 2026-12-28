'use client';

import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { adultFields, contactSample, guardianFields, joinRevisions } from '../../data/member-join-comparison';
import { JoinLens, useJoinLens } from './JoinLens';
import { ComparisonRow, JoinScreen, position, type Inspect } from './JoinScreen';

const row = joinRevisions.contacts;
const empty = contactSample.map(() => '');
const labels = ['First name', 'Last name', 'Mobile', 'Email'];

function FieldValues({ values, guardian = false }: { values: string[]; guardian?: boolean }) {
  return (guardian ? guardianFields : adultFields).map((rect, i) =>
    <span key={i} aria-hidden="true" className="mj-field-value" style={position(guardian ? row.to : row.from, rect)}>
      {values[i]}
    </span>);
}

export function JoinAutofill({ onInspect }: Inspect) {
  const lens = useJoinLens();
  const [input, setInput] = useState(contactSample);
  const [copied, setCopied] = useState(contactSample);
  const [replay, setReplay] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!lens.open || manual || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    schedule(() => { setInput(empty); setCopied(empty); }, 0);
    let time = 400;
    contactSample.forEach((value, i) => {
      for (let n = 1; n <= value.length; n++) {
        schedule(() => setInput(old => old.map((v,k) => k === i ? value.slice(0,n) : v)), time);
        time += 50;
      }
      schedule(() => setCopied(old => old.map((v,k) => k === i ? value : v)), time + 120);
      time += 290;
    });
    return () => timers.forEach(clearTimeout);
  }, [lens.open, manual, replay]);

  useEffect(() => {
    if (!manual) return;
    const timer = window.setTimeout(() => setCopied(input), 220);
    return () => window.clearTimeout(timer);
  }, [manual, input]);

  const adult = <div className="mj-fields">
    <strong>Primary member
      <button type="button" aria-label="Replay autofill" onClick={() => {
        setManual(false); setInput(contactSample); setCopied(contactSample); setReplay(n => n + 1);
      }}><RotateCcw size={13} aria-hidden="true"/> Replay</button>
    </strong>
    {labels.map((label,i) => <label key={label}>{label}
      <input aria-label={'Adult ' + label.toLowerCase()} autoComplete="off" spellCheck={false}
        inputMode={i === 2 ? 'tel' : i === 3 ? 'email' : 'text'}
        value={input[i]} maxLength={60}
        onFocus={e => {setManual(true); e.target.select();}}
        onChange={e => {
          const value = e.target.value;
          setManual(true);
          setInput(old => old.map((v,k) => k === i ? value : v));
        }}/>
    </label>)}
  </div>;
  const guardian = <div className="mj-fields mj-guardian" aria-live="polite">
    <strong>Parent/Guardian Contact</strong>
    {labels.map((label,i) => <div key={label}>{label}
      <span className="mj-copied" key={copied[i]} title={copied[i]}>{copied[i]}</span>
    </div>)}
  </div>;
  const showSample = !manual && !lens.open;
  return <ComparisonRow row={row} onInspect={onInspect}
    original={<FieldValues values={showSample ? contactSample : input}/>}
    lens={<JoinLens lens={lens} detail={row.from} label="Try entering the adult’s details"
      areas={[{ bounds:[133,76,726,388], content:adult }]}/>}>
    <JoinScreen detail={row.to} onInspect={onInspect}
      lens={<JoinLens lens={lens} detail={row.to} label="Show guardian autofill"
        areas={[{ bounds:[132,141,692,332], content:guardian }]}/>}>
      <FieldValues values={showSample ? contactSample : copied} guardian/>
    </JoinScreen>
  </ComparisonRow>;
}
