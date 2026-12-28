const sketches = [
  <g key="feedback">
    <path fill="#f8bc83" d="M31 17q24-3 24 12c1 6-2 9-5 11l2 8-9-5q-13 2-18-6"/>
    <path fill="#fffaf1" d="M11 30C0 23 5 8 22 7c13-1 21 4 21 13S31 35 19 33l-11 6Z"/>
    <path d="m14 18 18-2m-17 8 10-1M45 11l3-6m2 9 6-3"/>
  </g>,
  <g key="rules">
    <path fill="#f8cb76" d="m13 10 30-4 5 39-31 4Z"/>
    <path fill="#fffcf3" d="m10 8 31 3-4 39-31-4Z"/>
    <path fill="#abc1aa" d="M18 6l5 1q1-7 7 0l5 1-1 6-17-2Z"/>
    <path d="m13 20 2 3 5-5m4 4 10 1m-22 6 2 3 5-5m4 4 9 1m-20 6 3 1m7 1 8 1"/>
    <path fill="#f0a57d" d="m34 37 18-24 5 4-19 23-6 3Z"/><path d="m34 37 4 3m11-22 4 3"/>
  </g>,
  <g key="validation">
    <path fill="#a2bebd" d="M6 8q21-2 44 0l1 31-45 1Z"/>
    <path fill="#fffaf1" d="m10 12 36-1 1 23-37 1Z"/><path d="m2 40 53-1q0 6-6 6L8 46q-6 0-6-6Z" fill="#eed6b8"/>
    <path d="m19 18-5 5 5 4m7-9-3 11m7-10 5 4-5 5"/>
    <path fill="#acbf91" d="M57 35c0 14-22 15-22 1-1-15 22-15 22-1Z"/><path d="m41 35 4 4 7-9"/>
  </g>,
];

export function ResearchSketch({ index }: { index: number }) {
  return <svg viewBox="0 0 60 54" stroke="#51392a" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{sketches[index]}</svg>;
}
