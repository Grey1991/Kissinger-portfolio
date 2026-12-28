'use client';

import { guardJourney } from '../../data/surfguard-study';
import { SurfGuardShortcuts } from './SurfGuardShortcuts';
import { SurfGuardPriorities } from './SurfGuardPriorities';
import { JourneyMap } from './JourneyMap';

type Props = { onInspect: (src: string) => void };

export function SurfGuardResearch({ onInspect }: Props) {
  return <>
    <h3 className="case-study-heading">What do administrators need to see first?</h3>
    <SurfGuardPriorities onInspect={onInspect}/>
    <SurfGuardShortcuts onInspect={onInspect}/>
    <JourneyMap stages={guardJourney} label="Preview the administrator’s member lookup"
      description="Finding the right membership across clubs. The curve illustrates possible moments of uncertainty, based on the screen flow."
      onInspect={onInspect}/>
    <blockquote>How can an administrator act on a member’s record without losing sight of the club, compliance checks and permissions?</blockquote>
  </>;
}
