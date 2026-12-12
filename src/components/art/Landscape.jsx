/** Dawn over a quiet dairy village. Animate .b-night, .b-sun, .b-far, .b-mid. */
function Palm({ x, y, s = 1 }) {
  const fronds = [
    'M0 0 C-30 -10 -60 0 -84 22',
    'M0 0 C-26 -26 -58 -30 -80 -18',
    'M0 0 C-8 -30 -30 -52 -52 -58',
    'M0 0 C14 -30 36 -48 62 -50',
    'M0 0 C30 -18 60 -14 84 4',
    'M0 0 C30 -2 52 16 66 40',
    'M0 0 C-14 14 -24 36 -26 58',
  ]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C8 -70 -6 -140 10 -210" stroke="#1b2e21" strokeWidth="7" fill="none" strokeLinecap="round" />
      <g transform="translate(10 -210)" stroke="#1b2e21" strokeWidth="5" fill="none" strokeLinecap="round">
        {fronds.map((d, i) => <path key={i} d={d} />)}
      </g>
    </g>
  )
}

export default function Landscape() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9cf9c" />
          <stop offset=".55" stopColor="#f7e6c4" />
          <stop offset="1" stopColor="#fff5df" />
        </linearGradient>
        <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d171c" />
          <stop offset=".6" stopColor="#1f2428" />
          <stop offset="1" stopColor="#4a3226" />
        </linearGradient>
        <radialGradient id="sunGlow">
          <stop offset="0" stopColor="#fff3d1" stopOpacity="1" />
          <stop offset=".25" stopColor="#f6d28c" stopOpacity=".75" />
          <stop offset="1" stopColor="#f2c070" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#skyDay)" />
      <g className="b-sun" transform="translate(0 0)">
        <circle cx="840" cy="690" r="340" fill="url(#sunGlow)" />
        <circle cx="840" cy="690" r="78" fill="#fff6dc" />
      </g>
      <rect className="b-night" width="1440" height="900" fill="url(#skyNight)" />

      <path className="b-far" fill="#8b9b78" opacity=".75"
        d="M0 640 C200 560 380 600 560 570 C760 535 900 600 1100 560 C1260 530 1360 560 1440 545 L1440 900 L0 900Z" />
      <g className="b-mid">
        <path fill="#4c6650" d="M0 705 C180 650 340 690 520 662 C720 628 880 700 1080 672 C1240 648 1360 682 1440 668 L1440 900 L0 900Z" />
        <g fill="#233B2B">
          <rect x="300" y="652" width="86" height="44" />
          <path d="M290 656 L343 622 L396 656 Z" />
          <rect x="332" y="668" width="16" height="16" fill="#f5c86b" />
        </g>
        <Palm x={250} y={690} s={.9} />
        <Palm x={1240} y={668} s={1.05} />
        <Palm x={1300} y={676} s={.75} />
        <Palm x={600} y={668} s={.62} />
      </g>
      <path fill="#233B2B" d="M0 790 C240 748 480 778 720 756 C960 734 1200 776 1440 750 L1440 900 L0 900Z" />
    </svg>
  )
}
