export function YarnRail() {
  return (
      <div className="yarn-rail" aria-hidden="true">
        <svg className="work-yarn" viewBox="0 0 144 428" preserveAspectRatio="xMidYMin meet" focusable="false">
          <defs>
            <clipPath id="yarn-ball-outline">
              <path d="M.4 24C0 13 6 4 15 1.7 23-1 30 0 36 5 43 10 46 17 45 25 44 31 41 35 36 38 30 43 21 44.5 13 42 5 40 .4 34 .4 24Z"/>
            </clipPath>
            <path id="rolling-course" d="M112 70C124 99 117 122 108 144S117 188 112 214 99 253 105 279 120 311 114 338 101 376 110 401"/>
            <path id="laid-yarn" pathLength="100" d="M84 76C79 74 74 77 77 81 81 87 92 81 100 91 111 108 87 124 85 143 83 157 95 166 88 179 78 195 57 188 61 176 65 164 89 176 86 201 85 224 73 240 79 259 84 275 99 278 96 299 93 319 79 327 81 346 82 369 98 381 91 399"/>
            <mask id="thread-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="144" height="428">
              <use href="#laid-yarn" className="yarn-reveal" fill="none" stroke="white" strokeWidth="7"/>
            </mask>
            <path id="live-thread" d="M84 76Q85 71 88 68"/>
          </defs>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g mask="url(#thread-reveal)">
              <use href="#laid-yarn" stroke="#b74c59" strokeWidth="2.5"/>
              <use href="#laid-yarn" stroke="#f5a095" strokeWidth=".85" strokeDasharray=".5 .8 1.4 1"/>
            </g>
            <use href="#live-thread" stroke="#b74c59" strokeWidth="2.5"/>
            <use href="#live-thread" stroke="#f5a095" strokeWidth=".85" strokeDasharray="2.7 1.8"/>
          </g>
          <g className="kitten-travel" transform="translate(6 0)">
            <svg width="96" height="84.92" viewBox="0 0 260 230" overflow="hidden">
              <image className="kitten-frames" href="/studio/kitten-pat.webp" width="1560" height="230" />
            </svg>
          </g>
          <ellipse className="yarn-shadow" cx="112" cy="93" rx="19" ry="2.5" fill="#564838" opacity=".09"/>
          <g className="yarn-travel" transform="translate(112 70)">
            <g className="yarn-size">
              <g className="yarn-spin">
                <g transform="translate(-25.2 -24.6) scale(1.12)">
                  <image href="/studio/yarn.webp" width="48" height="51.09" clipPath="url(#yarn-ball-outline)"/>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>
  );
}
