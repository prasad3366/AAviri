import { useId } from 'react'
import { blob } from '../../lib/shapes'
import { safeId } from '../ui'

const LAYOUT = [
  [300, 300, 54, 11], [196, 268, 48, 23], [404, 262, 50, 37], [240, 380, 50, 41],
  [366, 382, 52, 53], [300, 196, 46, 67], [150, 350, 40, 79], [450, 352, 42, 83],
]

/** Palakova served on a banana leaf over a brass plate. */
export default function PalakovaPlate({ count = 8, className = '', title = 'Homemade Palakova served on a banana leaf' }) {
  const id = safeId(useId())
  const pieces = LAYOUT.slice(0, count)
  return (
    <svg viewBox="0 0 600 600" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`${id}p`} cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#f2d394" />
          <stop offset=".6" stopColor="#c7964f" />
          <stop offset="1" stopColor="#6d4934" />
        </radialGradient>
        <radialGradient id={`${id}pi`} cx=".5" cy=".45" r=".55">
          <stop offset="0" stopColor="#e9c27c" />
          <stop offset="1" stopColor="#b8833f" />
        </radialGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5f8f4a" />
          <stop offset=".5" stopColor="#3f6e36" />
          <stop offset="1" stopColor="#2b5128" />
        </linearGradient>
        <radialGradient id={`${id}k`} cx=".42" cy=".38" r=".65">
          <stop offset="0" stopColor="#f6e2b6" />
          <stop offset=".6" stopColor="#e4c38b" />
          <stop offset="1" stopColor="#c08d55" />
        </radialGradient>
        <filter id={`${id}g`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n" />
          <feDiffuseLighting in="n" surfaceScale="1.8" lightingColor="#fff6e6" result="l">
            <feDistantLight azimuth="235" elevation="52" />
          </feDiffuseLighting>
          <feComposite in="l" in2="SourceGraphic" operator="arithmetic" k1="1.2" k2="0" k3="0" k4="0" result="t" />
          <feComposite in="t" in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      <ellipse cx="312" cy="318" rx="282" ry="278" fill="#000" opacity=".3" />
      <circle cx="300" cy="300" r="276" fill={`url(#${id}p)`} />
      <circle cx="300" cy="300" r="240" fill={`url(#${id}pi)`} />
      <circle cx="300" cy="300" r="240" fill="none" stroke="#f6dea6" strokeOpacity=".5" strokeWidth="1.5" />

      <g transform="rotate(-24 300 300)">
        <path d="M70 300 C120 200 260 168 420 186 C500 196 548 240 548 300 C548 360 500 404 420 414 C260 432 120 400 70 300 Z" fill={`url(#${id}l)`} />
        <path d="M74 300 L546 300" stroke="#a7c98c" strokeWidth="3" opacity=".7" />
        {Array.from({ length: 13 }, (_, i) => {
          const x = 110 + i * 34
          return <path key={i} d={`M${x} 300 Q${x + 18} 250 ${x + 34} ${206 + Math.abs(6 - i) * 3} M${x} 300 Q${x + 18} 350 ${x + 34} ${394 - Math.abs(6 - i) * 3}`} stroke="#9dc283" strokeWidth="1" fill="none" opacity=".35" />
        })}
      </g>

      {pieces.map(([x, y, r, s]) => (
        <ellipse key={`s${s}`} cx={x + 6} cy={y + 12} rx={r * 1.02} ry={r * .82} fill="#2a1a10" opacity=".28" />
      ))}
      <g filter={`url(#${id}g)`}>
        {pieces.map(([x, y, r, s]) => (
          <path key={s} d={blob(x, y, r, s, { points: 10, vary: .22 })} fill={`url(#${id}k)`} />
        ))}
      </g>
      {pieces.map(([x, y, r, s]) => (
        <ellipse key={`h${s}`} cx={x - r * .25} cy={y - r * .3} rx={r * .38} ry={r * .2} fill="#fff8e6" opacity=".35" />
      ))}
    </svg>
  )
}
