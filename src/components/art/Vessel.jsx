import { spiral } from '../../lib/shapes'

/**
 * Top view of a brass vessel with milk reducing.
 * Animate: .v-milk (fill), .v-swirl (rotation/opacity), .v-ladle (rotation), .v-bubbles (opacity)
 */
const bubbles = [
  [220, 240, 7, 0], [360, 210, 5, .4], [400, 330, 8, .9], [260, 380, 6, 1.3], [320, 300, 4, .2],
  [190, 320, 5, 1.6], [340, 410, 7, .7], [430, 260, 4, 1.1], [280, 190, 5, 1.8], [230, 430, 4, .5],
]

export default function Vessel() {
  return (
    <svg viewBox="0 0 600 600" className="h-full w-full" role="img" aria-label="Milk slowly reducing in a traditional brass vessel">
      <defs>
        <radialGradient id="vRim" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#e2b977" />
          <stop offset=".55" stopColor="#a8743f" />
          <stop offset="1" stopColor="#4a2d1a" />
        </radialGradient>
        <radialGradient id="vWall" cx=".5" cy=".5" r=".5">
          <stop offset=".86" stopColor="#3b2416" />
          <stop offset="1" stopColor="#8a5a32" />
        </radialGradient>
        <radialGradient id="vSheen" cx=".38" cy=".32" r=".6">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vShade" cx=".5" cy=".5" r=".5">
          <stop offset=".7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#3a2010" stopOpacity=".45" />
        </radialGradient>
        <linearGradient id="vWood" x1="0" x2="1">
          <stop offset="0" stopColor="#8a5a36" />
          <stop offset=".5" stopColor="#b98657" />
          <stop offset="1" stopColor="#6d4934" />
        </linearGradient>
        <clipPath id="vClip"><circle cx="300" cy="300" r="226" /></clipPath>
      </defs>

      <ellipse cx="312" cy="318" rx="290" ry="286" fill="#000" opacity=".35" />
      <circle cx="300" cy="300" r="282" fill="url(#vRim)" />
      <circle cx="300" cy="300" r="282" fill="none" stroke="#f1d39b" strokeOpacity=".45" strokeWidth="2" />
      <circle cx="300" cy="300" r="246" fill="url(#vWall)" />

      <g clipPath="url(#vClip)">
        <circle className="v-milk" cx="300" cy="300" r="226" fill="#FFFDF8" />
        <g className="v-swirl" style={{ transformOrigin: '300px 300px' }} opacity="0">
          <path d={spiral(300, 300, 3.4, 210)} fill="none" stroke="#fff8ea" strokeWidth="9" strokeLinecap="round" opacity=".7" />
          <path d={spiral(300, 300, 3.4, 210)} fill="none" stroke="#8a5a36" strokeWidth="2" strokeOpacity=".25" transform="rotate(18 300 300)" />
        </g>
        <g className="v-bubbles">
          {bubbles.map(([x, y, r, d], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="none" stroke="#e8dcc6" strokeWidth="1.6" className="bubble" style={{ animationDelay: `${d}s` }} />
          ))}
        </g>
        <circle cx="300" cy="300" r="226" fill="url(#vShade)" />
        <circle cx="300" cy="300" r="226" fill="url(#vSheen)" />
      </g>

      <g className="v-ladle" style={{ transformOrigin: '300px 300px' }}>
        <path d="M370 288 L640 196 L646 214 L376 306 Z" fill="url(#vWood)" />
        <ellipse cx="352" cy="300" rx="44" ry="30" transform="rotate(-18 352 300)" fill="url(#vWood)" />
        <ellipse cx="350" cy="298" rx="30" ry="18" transform="rotate(-18 350 298)" fill="#5a3a26" opacity=".35" />
      </g>
    </svg>
  )
}
