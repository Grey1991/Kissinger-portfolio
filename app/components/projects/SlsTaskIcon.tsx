import type { personas } from '../../data/sls-research';

type Task = typeof personas[number]['tasks'][number]['icon'];

// Small objects from the member, family and club workflows, in the portrait palette.
const drawings = {
  membership: <g transform="rotate(-8 24 22)">
    <rect x="4" y="8" width="40" height="28" rx="5" fill="#fff8e9"/>
    <path d="M4 16v-3q0-5 5-5h30q5 0 5 5v3Z" fill="#ea8860"/>
    <circle cx="15" cy="23" r="3.6" fill="#f1bd84"/>
    <path d="M9 32q6-10 12 0Z" fill="#81aaa4"/><path d="M26 22h12m-12 6h8"/>
  </g>,
  training: <g>
    <path d="m11 19 2 11q11 7 23-1l1-11" fill="#83ada6"/>
    <path d="m2 16 22-9 22 9-22 9Z" fill="#a2c5bf"/>
    <path d="m24 16 16 3v10"/><path d="m40 27-3 9h6Z" fill="#f5bd59"/>
  </g>,
  payment: <g transform="rotate(5 24 22)">
    <path d="M10 14h27l3 25H7Z" fill="#f8c567"/>
    <path d="M16 17v-6a7 7 0 0 1 14 0v6" fill="none"/>
    <path d="M29 25h15v11H29Z" fill="#88b4ab"/><path d="M29 29h15"/>
  </g>,
  patrol: <g>
    <path d="m7 37 9-33M15 6q13-3 26 6l-4 15q-14-9-26-6Z" fill="#ed845c"/>
    <path d="m13 13q14-2 26 6l-2 8q-14-9-26-6Z" fill="#ffd269"/>
    <path d="M3 38q5-4 10 0t10 0 10 0 10 0" stroke="#528980" strokeWidth="2.5"/>
  </g>,
  family: <g>
    <path d="M4 36q0-15 12-15t12 15Z" fill="#92b2a4"/>
    <circle cx="16" cy="14" r="8" fill="#ffce96"/>
    <path d="M23 37q0-11 10-11t10 11Z" fill="#ee996e"/>
    <circle cx="33" cy="21" r="6" fill="#f0b685"/><path d="M36 4v9m-4-4.5h8"/>
  </g>,
  contact: <g transform="rotate(-6 24 22)">
    <rect x="9" y="4" width="29" height="35" rx="4" fill="#a8c6bb"/>
    <path d="M6 12h6m-6 9h6m-6 9h6"/>
    <path d="M24 29c-17-10-5-20 0-13 6-7 17 3 0 13Z" fill="#fff6e7"/>
  </g>,
  fees: <g>
    <path d="M5 15h24v22H5Z" fill="#ec956a"/><path d="m5 15 6-8h23l-5 8M9 20h15"/>
    <circle cx="33" cy="28" r="11" fill="#ffce68"/>
    <path d="M36 24q-7-3-6 1 0 2 3 3 5 1 3 4-2 2-6 0m3-11v14"/>
  </g>,
  transfer: <g>
    <path d="M7 20A17 17 0 0 1 37 11l3 5m-10-3 10 3 1-10" stroke="#528980" strokeWidth="3"/>
    <path d="M41 24A17 17 0 0 1 11 33l-3-5m10 3L8 28 7 38" stroke="#c76544" strokeWidth="3"/>
    <path d="M19 19h10v9H19Z" fill="#f7cc80"/><path d="m16 20 8-7 8 7Z" fill="#f29066"/>
  </g>,
  requests: <g>
    <path d="M8 8h30v26H8Z" fill="#fff9ee"/><path d="M14 14h17m-17 6h11"/>
    <path d="M3 22h13l3 6h10l3-6h13l-4 16H7Z" fill="#c2bbdb"/>
  </g>,
  forms: <g transform="rotate(6 24 22)">
    <path d="M8 5h26v34H8Z" fill="#fff9ed"/><path d="M14 12h14m-14 6h10m-10 6h5"/>
    <path d="m29 30-3 11 7-4 6 3-2-12" fill="#ea9069"/>
    <circle cx="32" cy="25" r="8" fill="#ffd273"/><path d="m28 25 3 3 5-6"/>
  </g>,
  orders: <g transform="rotate(-5 24 22)">
    <path d="M10 5h28v35l-5-4-5 4-5-4-4 4-5-4-4 4Z" fill="#fffbef"/>
    <path d="M16 13h10m-10 6h8m-8 6h7"/>
    <circle cx="34" cy="26" r="9" fill="#96bcb1"/><path d="m30 26 3 3 5-6"/>
  </g>,
  nippers: <g>
    <path d="M7 25Q7 6 24 6t17 19Z" fill="#f5c561"/>
    <path d="M15 25q1-14 9-19 8 6 9 19Z" fill="#e67552"/>
    <path d="M9 25q5 14 14 9t16-9M20 34l-2 6m5-6 4 5"/>
  </g>,
};

export function SlsTaskIcon({ task }: { task: Task }) {
  return <svg width="44" height="40" viewBox="0 0 48 44" aria-hidden="true" fill="none"
    stroke="#54392c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {drawings[task]}
  </svg>;
}
