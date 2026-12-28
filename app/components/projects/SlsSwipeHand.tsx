// The fingertip is the origin for the swipe and the contact ring.
export function SlsSwipeHand() {
  return <div className="tap-hand" aria-hidden="true">
    <i/>
    <svg viewBox="0 0 136 164" fill="none" stroke="#754b34" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path fill="#f6c59b" d="M47 112C36 108 24 102 10 99C1 97 2 84 14 82Q26 80 44 87L15 24C8 8 27 2 33 15L55 58C54 46 70 44 76 55C78 45 93 47 97 58C103 52 112 57 115 66L128 100C133 117 122 125 129 147L83 162C75 134 65 121 47 112Z"/>
      <path fill="#ffdfbc" stroke="none" d="M43 106Q27 96 8 93Q6 86 17 84Q30 83 48 92L18 24Q13 12 24 11Q31 11 34 23L56 65C54 48 67 46 73 56L81 70C76 52 85 48 93 57L102 72C100 58 109 57 113 68L122 99Q125 115 117 129Q89 148 68 125Z"/>
      <path d="m55 58 5 11m16-14 6 12m15-9 5 10M44 87q13 4 20 14m-34-56 7-3" strokeWidth="1.8"/>
      <path d="M19 23c-3-8 7-12 10-5l3 7q-4 4-10 4Z" stroke="#bb8161" fill="#ffefe0" strokeWidth="1.4"/>
      <path d="M75 139q30-3 52-16l8 26-51 14Z" fill="#c5d6c7"/>
      <path d="m87 144 4 11m4-13 4 10m4-12 4 10m4-13 4 10m4-13 4 10" stroke="#78917e" strokeWidth="1.6"/>
    </svg>
  </div>;
}
