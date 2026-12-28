'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { joinRevisions, type Box } from '../../data/member-join-comparison';
import { JoinLens, useJoinLens } from './JoinLens';
import { JoinScreen, position, type Inspect } from './JoinScreen';

// Preview a change once. A visitor's own selection always takes precedence.
function usePriceDemo() {
  const lens = useJoinLens();
  const [choice, setChoice] = useState<boolean>();
  const [preview, setPreview] = useState(true);
  useEffect(() => {
    if (!lens.open || choice !== undefined || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers = [
      window.setTimeout(() => setPreview(true), 0),
      window.setTimeout(() => setPreview(false), 940),
      window.setTimeout(() => setPreview(true), 2530),
    ];
    return () => timers.forEach(clearTimeout);
  }, [lens.open, choice]);
  return { lens, selected: choice ?? (!lens.open || preview), setChoice };
}

function Amount({ amount }: { amount: number }) {
  return <strong className="mj-amount" aria-live="polite" aria-atomic="true">
    <span key={amount}>${amount}.00</span>
  </strong>;
}

export function JoinEstimate({ onInspect }: Inspect) {
  const { lens, selected: family, setChoice } = usePriceDemo();
  const detail = joinRevisions.price.to;
  const total = family ? 2 : 1;
  const estimate = <div className="mj-estimate">
    <div role="group" aria-label="Who is joining?">
      {['Myself and my child', 'My child only'].map((label,i) =>
        <button key={label} type="button" aria-pressed={family === (i === 0)}
          onClick={() => setChoice(i === 0)}><i/>{label}</button>)}
    </div>
    <div className="mj-fees">
      <div>{family ? 'Primary member' : 'Child membership'}<b>$1.00</b></div>
      <div data-hidden={!family} aria-hidden={!family}>Additional member<b>$1.00</b></div>
      <div>Base Total<Amount amount={total}/></div>
    </div>
  </div>;
  return <JoinScreen detail={detail} onInspect={onInspect}
    lens={<JoinLens lens={lens} detail={detail} label="Try the family fee estimate"
      areas={[{ bounds:[165,78,662,352], content:estimate }]}/>}>
    {['parent','child'].map((key,i) => <span key={key} aria-hidden="true" className="mj-scenario"
      data-selected={family === (i === 0)} style={position(detail,[248,129 + i*19,12,12])}/>)}
    {!family && <span className="mj-price-mask" style={position(detail,[246,246,500,34])}/>}
    <span className="mj-base" style={position(detail,[670,285,70,27])}>${total}.00</span>
  </JoinScreen>;
}

export function JoinExtras({ onInspect, onNavigate }: Inspect & { onNavigate: (id: string) => void }) {
  const { lens, selected: cap, setChoice } = usePriceDemo();
  const detail = joinRevisions.selection.to;
  const place = (rect: Box) => position(detail, rect);
  const total = cap ? 22 : 2;
  const option = <button className="mj-cap-row" type="button" aria-label="Include club cap"
    aria-pressed={cap} onClick={() => setChoice(!cap)}>
    <i>{cap && <Check size="100%" strokeWidth={3}/>}</i>Club Cap <b>$20.00</b>
  </button>;
  const summary = <div className="mj-fees">
    <div>Family membership<b>$2.00</b></div>
    <div data-hidden={!cap} aria-hidden={!cap}>Club Cap<b>$20.00</b></div>
    <div>Total Amount Due<Amount amount={total}/></div>
  </div>;
  return <>
    <JoinScreen detail={detail} onInspect={onInspect}
      lens={<JoinLens lens={lens} detail={detail} label="Try adding or removing a club cap" areas={[
        { bounds:[42,402,1000,173], content:option },
        { bounds:[355,597,945,247], content:summary },
      ]}/>}>
      {!cap && <>
        <span className="mj-uncapped" style={place([69,523,852,45])}><i/>Club Cap <b>$20.00</b></span>
        <span className="mj-primary-fee" style={place([831,184,69,32])}>$1.00</span>
        <span className="mj-addon-fee" style={place([820,304,82,45])}>$0.00</span>
        <span className="mj-price-mask" style={place([1017,620,265,61])}/>
      </>}
      <span className="mj-subtotal" style={place([1180,690,101,31])}>${total}.00</span>
      <span className="mj-due-now" style={place([1156,746,112,49])}>${total}.00</span>
    </JoinScreen>
    <button type="button" className="mj-jump" onClick={() => onNavigate('mj-selection')}>
      Follow all nine stages <ArrowRight size={16} aria-hidden="true"/>
    </button>
  </>;
}
