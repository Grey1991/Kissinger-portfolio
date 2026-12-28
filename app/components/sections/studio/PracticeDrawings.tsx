/* These are small drawings of design activities, independent of the project gallery. */
function Research() {
  return <>
    <g transform="rotate(-8 95 73)">
      <path fill="#fffdf5" d="M36 33h108v79H36z" />
      <path d="M51 52h28m-28 9h47M51 74h69m-69 8h43m-43 9h52" className="soft-ink" />
      <path fill="#f3ca86" d="M65 26l42 2-2 12-42-1z" stroke="none" />
    </g>
    <g className="chatter">
      <path fill="#bed7cb" d="M113 18h49q10 0 10 10v14q0 9-10 9h-7l-11 11-2-11h-29q-10 0-10-9V28q0-10 10-10Z" />
      <path d="M113 21h49q6 0 7 6" stroke="#fafff5"/>
      {[125,137,149].map(x => <circle key={x} cx={x} cy="35" r="2.4" fill="currentColor" stroke="none"/>)}
    </g>
    <g className="lens">
      <path d="M119 87l11 10" strokeWidth="5"/>
      <path fill="#ed977a" d="M126 96l8-8 25 23q5 5 0 10-4 4-9 0Z"/>
      <path d="M134 93l22 21" stroke="#ffdfbc"/>
      <circle cx="103" cy="75" r="32" fill="#869bac"/>
      <circle cx="103" cy="75" r="27" fill="#e8f2f3"/>
      <circle cx="103" cy="69" r="8" fill="#efb48a"/>
      <path fill="#f5ce7c" d="M87 91c3-16 28-17 32 0q-16 14-32 0Z"/>
      <path d="M81 71q2-11 13-16" stroke="white" strokeWidth="4"/>
    </g>
  </>;
}

function Architecture() {
  return <>
    <path d="M104 43v23H42v29m62-29h61v29m-61-29v30" className="soft-ink"/>
    <g className="route">
      <path d="M104 43v23h61v25m-4-6 4 6 5-6" pathLength="1" stroke="#bb534c" strokeWidth="3" />
    </g>
    <g transform="rotate(-3 105 34)">
      <rect x="71" y="16" width="66" height="29" rx="7" fill="#f3c882"/>
      <path d="M85 28h37m-37 6h21"/>
    </g>
    {['#b8d7c1','#bed6e8','#f4b7b0'].map((color,i)=>(
      <g key={color} transform={`translate(${17+i*62} 94) rotate(${[-4,3,-2][i]} 24 14)`}>
        <rect width="49" height="27" rx="5" fill={color}/>
        <path d="M9 11h30M9 17h18" className="soft-ink"/>
      </g>
    ))}
    <g transform="rotate(9 104 65)">
      <path fill="#fff9e9" d="M104 49l17 16-17 16-17-16Z"/>
      <path d="M101 60q4-4 7 0 1 3-4 6v1m0 5v.5"/>
    </g>
    <path d="M148 32l9-4m-10 10 8 3m-14-16 3-8" stroke="#b66952"/>
  </>;
}

function Prototype() {
  return <>
    <g transform="rotate(-7 72 72)">
      <rect x="35" y="22" width="65" height="95" rx="8" fill="#fffaf0"/>
      <rect x="44" y="32" width="46" height="29" rx="3" fill="#d7e7ef"/>
      <path d="M46 59l16-17 10 9 6-7 10 14" stroke="#688493"/>
      <path d="M46 71h40M46 78h25" className="soft-ink"/>
      <rect x="45" y="89" width="42" height="14" rx="6" fill="#ed9b84"/>
    </g>
    <g className="to-screen">
      <g transform="rotate(6 150 68)">
        <rect x="122" y="15" width="57" height="88" rx="8" fill="#fefaf2"/>
        <circle cx="151" cy="48" r="17" fill="#a1ceaf" />
        <path d="M143 48l5 5 11-12" strokeWidth="3"/>
        <path d="M136 77h29m-23 6h17" className="soft-ink"/>
      </g>
    </g>
    <path d="M89 95q22-3 17-25t13-30m-6-4 6 4-7 4" stroke="#bd5750" strokeWidth="2.5"/>
    <g className="pointer">
      <path fill="#f1c369" d="M67 92l31 8-10 5 11 13-7 6-11-14-5 10Z" />
      <path d="M61 85l-5-7m13 6 3-7m-15 16-9-1" stroke="#b84d41" />
    </g>
  </>;
}

function Responsive() {
  return <>
    <g className="monitor">
      <rect x="24" y="27" width="137" height="80" rx="6" fill="#abc7d2"/>
      <rect x="31" y="34" width="123" height="66" rx="2" fill="#fffdf6"/>
      <path d="M32 46h121M58 46v51" className="soft-ink"/>
      <path d="M38 40h1m6 0h1m6 0h1" strokeWidth="3"/>
      <path d="M39 56h11M39 64h11M39 72h11M39 80h7" className="soft-ink"/>
      <path d="M13 106h157l-5 8H22q-5 0-9-8Z" fill="#d5dedd"/>
      <path d="M74 83l10-26 11 26m-17-9h13m22-5v14m-1-11q-8-7-12 1-3 11 6 10 4 0 7-5" strokeWidth="2.6"/>
    </g>
    <g className="handset">
      <g transform="rotate(6 154 90)">
        <rect x="137" y="48" width="46" height="78" rx="7" fill="#eab7a2"/>
        <rect x="141" y="53" width="38" height="68" rx="5" fill="#fffbf0"/>
        <path d="M155 57h10m-11 59h12"/>
        <circle cx="160" cy="85" r="15" fill="#bbd4f2"/>
        <circle cx="160" cy="78" r="2" fill="#534d4a"/>
        <path d="M151 82q9 3 18 0m-9 2v5l-5 5m5-5 5 5"/>
      </g>
    </g>
    <path d="M167 27l9-6m-8 13 11 1m-20-16 4-8" stroke="#c77c52"/>
  </>;
}

function Components() {
  return <>
    <g transform="rotate(-4 104 67)">
      <rect x="32" y="24" width="139" height="89" rx="8" fill="#fefdf6"/>
      <path d="M42 38h44m-44 7h26" className="soft-ink"/>
      <rect x="120" y="33" width="39" height="17" rx="9" fill="#a2c9ad"/>
      <circle cx="150" cy="41.5" r="6" fill="#fffdf3"/>
      {['#c9dbef','#ead0df','#f7cd81'].map((color,i)=><circle key={color} cx={49+23*i} cy="66" r="9" fill={color}/>)}
      <rect x="42" y="87" width="53" height="13" rx="6" fill="#f2aa94"/>
      <rect x="122" y="65" width="36" height="33" rx="3" strokeDasharray="4 4" stroke="#958a7d"/>
    </g>
    <g className="component-tile">
      <g transform="rotate(7 149 91)">
        <rect x="124" y="68" width="49" height="46" rx="4" fill="#d3c4ed"/>
        <path d="M149 78l12 12-12 12-12-12Z" fill="#fffcf3"/>
        <path d="M149 78v24m-12-12h24" />
      </g>
    </g>
  </>;
}

function Charts() {
  return <>
    <g transform="rotate(2 94 77)">
      <rect x="27" y="28" width="136" height="86" rx="7" fill="#fffdf5"/>
      <path d="M39 40h35m-35 6h19M40 101h109" className="soft-ink"/>
      {[18,32,23,44,34].map((h,i)=><rect key={h} x={46+i*18} y={99-h} height={h} width="12" rx="2"
        fill={['#a3bfd8','#8ebbae','#f3c576','#86b8ac','#f0aa96'][i]} className="chart-bar" />)}
      <path d="M40 76l30-17 18 5 15-16" stroke="#c06d56" strokeWidth="2.5" />
    </g>
    <g className="pie">
      <path d="M141 14a32 32 0 1 0 32 32h-32Z" fill="#f0bf70"/>
      <path d="M146 9v32h32a32 32 0 0 0-32-32Z" fill="#a3c1db"/>
      <path d="M141 46l-21 24a32 32 0 0 0 53-24Z" fill="#d78b87"/>
      <circle cx="141" cy="46" r="12" fill="#fffdf5"/>
    </g>
  </>;
}

function Verification() {
  return <>
    <g transform="rotate(-7 100 70)">
      <rect x="55" y="17" width="94" height="109" rx="8" fill="#edc58c"/>
      <rect x="62" y="25" width="80" height="92" rx="2" fill="#fffdf5"/>
      <path d="M83 31V17h12a7 7 0 0 1 14 0h12v14Z" fill="#a1bbbf"/>
      {[47,71,95].map(y=><g key={y} transform={`translate(73 ${y})`}>
        <rect width="13" height="13" rx="2" stroke="#9e978b"/>
        <path d="M22 4h34m-34 6h23" className="soft-ink"/>
        <path className="qa-tick" pathLength="1" d="M3 6l4 5 11-14" stroke="#477963" strokeWidth="2.8"/>
      </g>)}
    </g>
    <g className="pencil">
      <g transform="rotate(29 148 79)">
        <path d="M142 37h13v67l-6 16-7-16Z" fill="#f5d388"/>
        <path d="M142 45h13V35q-7-4-13 0Z" fill="#eaa291"/>
        <path d="M142 105h13m-6 15v-6m0-63v49" />
      </g>
    </g>
  </>;
}

export const practiceDrawings = {
  research: Research, architecture: Architecture, prototype: Prototype, responsive: Responsive,
  systems: Components, charts: Charts, delivery: Verification,
};
