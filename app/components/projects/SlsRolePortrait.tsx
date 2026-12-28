import type { personas } from '../../data/sls-research';

type Role = (typeof personas)[number]['id'] | 'returning';

// Original role illustrations, with a shared ink line and a different scene for each task.
function Member() {
  return <>
    <circle cx="182" cy="40" r="23" fill="#f5bf62" stroke="none"/>
    <path d="M16 76q16-10 32 0t32 0m58 0q17-10 34 0t34 0 27 0M3 90q21-9 42 0t42 0m63 6q14-10 30 0t31 0 27 0" stroke="#719999"/>
    <path d="M22 132 43 31m0 0 33 16-39 14" fill="#e57251"/><path d="M40 46 76 47 37 61Z" fill="#ffcf60"/>
    <path d="M51 139q1-32 37-45l24-4q29 7 41 49" fill="#f7c251"/>
    <path d="M75 102q25 31 52-5m-70 24 19 9m-5-4-2 13" />
    <path d="M92 78 88 97q15 18 29 1l-1-21" fill="#c8865d"/>
    <path d="M73 54Q69 28 96 23t41 24l-8 30-43 8q-13 0-15-15" fill="#54362d"/>
    <path d="M87 54q16-3 26-18 14 11 19 12l-1 15 5 8-6 2q-4 22-23 18-15-4-20-16-9 1-9-9 1-7 9-3Z" fill="#d6976e"/>
    <path d="M70 55Q66 24 95 16t40 20l-29 5Z" fill="#c9573f"/>
    <path d="M70 55q21-22 59-23l25 5q-8 6-31 6-24 0-53 12Z" fill="#e9754e"/>
    <path d="M92 18q12 1 19 15m-1-10 9-2" stroke="#f8dca2"/>
    <path d="m83 67 3 3m22-13q5-4 11 0m-6 6v3m10 11q-5 2-9-1" />
    <path d="m133 136 14-41q1-3 5-3l19 3q4 1 2 6l-14 38" fill="#465761"/>
    <path d="m151 99 3 1" stroke="white"/>
    <path d="M121 140q4-19 13-21l14-10q7 0 1 9l-7 6 15-2q9 2-3 17" fill="#d6976e"/>
    <path d="m166 79 6-9m5 15 11-5" stroke="#93533b"/>
  </>;
}

function Family() {
  return <>
    <circle cx="65" cy="56" r="37" fill="#f7ce98" stroke="none"/>
    <path d="M52 130q-2-26 21-42-16 1-25-13 9-3 9-21-3-29 20-36 11-7 25-2 24 3 24 35l-9 40-31 39" fill="#583b33"/>
    <path d="M41 140q1-30 22-40l24-11q33 5 46 49" fill="#8ba797"/>
    <path d="M82 74 78 97q18 17 26 1l-1-23" fill="#efb089"/>
    <path d="M76 56q18-2 31-24 2 10 12 14l1 17 4 6-7 3q-4 19-19 16-17-4-22-17-9 0-9-10 0-5 9-3Z" fill="#f3b993"/>
    <path d="M103 60v3m-6-8q5-4 10-1m-5 20q4 5 9 2M72 63l2 3M58 118l5 20"/>
    <circle cx="75" cy="73" r="3.5" fill="#edc869"/>
    <path d="M119 138q5-27 32-29 34-3 39 29" fill="#dea069"/>
    <path d="M146 99v15q9 8 18-2l-2-18" fill="#dd9874"/>
    <path d="M132 76q-5 21 9 29t29-9l6-23-28-13Z" fill="#f3b993"/>
    <path d="M131 81q-9-6-3-14-3-11 9-11 2-9 13-7 10-8 19 2 15 0 14 11 9 7 2 15 4 12-11 18l-1-12q-7-5-11-13-9 8-25 3Z" fill="#724834"/>
    <path d="M139 86v2m14-3v2m-12 10q5 4 9-1"/>
    <path d="m166 138 10-32q1-4 6-4l41 3q4 1 3 6l-9 27" fill="#677a7d"/>
    <path d="m197 92 3-9m-14 12-7-6M16 109h15m-8-8v15"/>
  </>;
}

function ReturningMember() {
  return <>
    <circle cx="59" cy="51" r="24" fill="#f8ca78" stroke="none"/>
    <path d="M12 86q13-8 26 0t26 0 26 0m-67 12q13-7 26 0t26 0m99 1q12-8 24 0t25 0" stroke="#719999"/>
    <path d="M46 140q4-34 42-44l24-4q36 7 48 48" fill="#79a6a4"/>
    <path d="M79 99q18 33 45-3l-9-4-26 1Z" fill="#ffcf69"/>
    <path d="M90 74l-3 24q15 19 29-2l-3-19" fill="#b77854"/>
    <path d="M82 77Q62 72 63 46q-9-12 5-18-1-13 14-10 5-12 20-5 11-7 19 4 18-1 13 15 11 5 0 18l-10 21Z" fill="#453630"/>
    <path d="M80 51q14-2 22-16 10 9 25 8l1 16 6 9-7 3q-5 23-24 18-14-3-21-17-10 1-11-10 0-8 10-4Z" fill="#d49269"/>
    <path d="M76 63l3 3m24-13q5-4 11-1m-5 7v3m-2 13q5 5 12 0M68 121l4 17"/>
    <g transform="rotate(9 173 84)">
      <rect x="142" y="62" width="63" height="43" rx="5" fill="#fff8e8"/>
      <path d="M143 72h61" stroke="#639686" strokeWidth="4"/>
      <circle cx="158" cy="84" r="4.5" fill="#f5bf62"/>
      <path d="M150 97q8-16 16 0Z" fill="#f5bf62"/>
      <path d="M175 84h21m-21 8h13"/>
    </g>
    <path d="M131 141q9-16 12-29 0-8 10-12l12-7q9 0 1 8l-6 4 22 2q-1 14-17 17l-6 17" fill="#d49269"/>
    <path d="M160 46l-2-9m12 9 7-11m1 17 10-3" stroke="#93533b"/>
  </>;
}

function Admin() {
  return <>
    <path d="M36 106V23h62v79" fill="#fff8e8"/><path d="M46 36h28M46 46h42M46 56h29M46 66h10" stroke="#9a9c94"/>
    <path d="M157 136q35-37 60-32v32" fill="#acb9b8"/>
    <path d="M70 139q6-36 39-48l31-2q47 14 51 50" fill="#7795a0"/>
    <path d="m105 94 14 21 24-23-8-17h-24Z" fill="#ac6f51"/>
    <path d="M90 57q-8-38 29-39 29-4 37 23 8 24-15 42l-18-23Z" fill="#433432"/>
    <path d="M141 26q-6-12 10-17 21-5 24 12 4 15-18 22" fill="#433432"/>
    <path d="M96 48q14-2 25-14 0 18 16 25 10-8 11 3-1 10-11 11-14 26-31 13-10-6-11-16l-4-7Z" fill="#bd805e"/>
    <path d="M101 59v3m18-3v3m-14 14q5 4 10-1m15-16 9-2m-31 1 3 1" />
    <g strokeWidth="2.3"><circle cx="99" cy="59" r="9"/><circle cx="120" cy="59" r="9.5"/></g>
    <path d="m102 94-8 11 14 13 11-3 10 6 22-19-8-11M119 115v21m46-16 2 16"/>
    <path d="M15 90h84q6 0 8 7l12 39H27Z" fill="#e2dfd8"/><path d="M27 136h124"/>
    <circle cx="66" cy="113" r="5" fill="#fff9ee"/>
    <path d="m190 58 6 5 13-15m-24 27h25" stroke="#639686" strokeWidth="3"/>
  </>;
}

export function SlsRolePortrait({ role, closeUp = false }: { role: Role; closeUp?: boolean }) {
  return <svg viewBox={closeUp ? '52 0 136 136' : '0 0 240 136'} fill="none" stroke="#49382f" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {role === 'member' ? <Member/> : role === 'family' ? <Family/> : role === 'returning' ? <ReturningMember/> : <Admin/>}
  </svg>;
}
