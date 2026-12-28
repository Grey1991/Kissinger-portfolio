'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { MapPin, Search } from 'lucide-react';
import { clubExamples, joinRevisions } from '../../data/member-join-comparison';
import { JoinAutofill } from './JoinAutofill';
import { JoinLens, useJoinLens } from './JoinLens';
import { JoinEstimate, JoinExtras } from './JoinPrices';
import { ComparisonRow, JoinScreen, position, type Inspect } from './JoinScreen';

function ClubFinder({ onInspect }: Inspect) {
  const detail = joinRevisions.club.to;
  const lens = useJoinLens();
  const searchBox = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<typeof clubExamples[number]>(clubExamples[1]);
  const search = query.trim().toLowerCase();
  const matches = clubExamples.filter(club =>
    [club.name, club.suburb, club.postcode].some(value => value.toLowerCase().includes(search)));
  const current = matches.includes(picked) ? picked : matches[0];
  const count = matches.length + (matches.length === 1 ? ' club' : ' clubs');
  const finder = <div className="mj-finder">
    <label className="mj-club-search">
      <Search size={16} aria-hidden="true"/>
      <input ref={searchBox} type="search" aria-label="Filter example clubs by name, suburb or postcode"
        placeholder="Club, suburb or postcode" autoComplete="off" value={query}
        onChange={event => setQuery(event.target.value)}/>
      <span>{count}</span>
    </label>
    <div className="mj-pins" role="group" aria-label="Example club locations">
      {current ? <div key={current.name} className="mj-locality" aria-hidden="true">
        <MapPin size={15}/><span>{current.suburb}<small>{current.postcode}</small></span>
      </div> : <div className="mj-no-clubs">
        <span>No match. Try Bondi or 2026.</span>
        <button type="button" onClick={() => { setQuery(''); searchBox.current?.focus(); }}>Show all clubs</button>
      </div>}
      {clubExamples.map((club,i) => matches.includes(club) && <button key={club.name} type="button"
        aria-pressed={current === club} aria-label={club.name}
        style={{left: club.x + '%', top: club.y + '%'}} onClick={() => setPicked(club)}>
        <span>{i + 1}</span>
      </button>)}
    </div>
    <div className="mj-club-list" role="group" aria-label="Matching clubs"
      style={{ '--club-count': matches.length } as CSSProperties}>
      {clubExamples.map((club,i) => matches.includes(club) && <button key={club.name} type="button"
        aria-pressed={current === club} onClick={() => setPicked(club)}>
        <span aria-hidden="true">{i + 1}</span>{club.name}<strong>{club.distance}</strong>
      </button>)}
    </div>
    <span className="sr-only" role="status">{current ? count + ', ' + current.name + ', ' + current.distance : 'No matches'}</span>
  </div>;

  return <JoinScreen detail={detail} onInspect={onInspect}
    lens={<JoinLens lens={lens} detail={detail} label="Search clubs and try the map"
      areas={[{ bounds:[150,42,692,462], content:finder }]}/>}>
    <span className="mj-query-snapshot" aria-hidden="true" style={position(detail,[249,69,296,18])}>
      {query || 'Club, suburb or postcode'}
    </span>
    <span className="mj-count-snapshot" aria-hidden="true" style={position(detail,[247,251,120,15])}>{count} found</span>
    <div className="mj-pin-snapshot" aria-hidden="true" style={position(detail,[248,97,496,146])}>
      {clubExamples.map(club => <span key={club.name} style={{left:club.x+'%',top:club.y+'%'}}
        data-selected={current === club} data-hidden={!matches.includes(club)}/>)}
    </div>
    {clubExamples.map(club => <span key={club.name} aria-hidden="true" className="mj-map-row"
      style={position(detail,club.rect)} data-selected={club === current} data-hidden={!matches.includes(club)}/>)}
  </JoinScreen>;
}

export function JoinComparisons({ onInspect, onNavigate }: Inspect & { onNavigate: (id: string) => void }) {
  return <div className="mj-legacy">
    <ComparisonRow row={joinRevisions.club} onInspect={onInspect}>
      <ClubFinder onInspect={onInspect}/>
    </ComparisonRow>
    <ComparisonRow row={joinRevisions.price} onInspect={onInspect}>
      <JoinEstimate onInspect={onInspect}/>
    </ComparisonRow>
    <JoinAutofill onInspect={onInspect}/>
    <ComparisonRow row={joinRevisions.selection} onInspect={onInspect}>
      <JoinExtras onInspect={onInspect} onNavigate={onNavigate}/>
    </ComparisonRow>
  </div>;
}
