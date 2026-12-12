import { useId } from 'react'
import { safeId } from '../ui'

/**
 * Slow-motion milk pour into a glass. Animate:
 *   .{p}-stream  → scaleY (origin top)
 *   .{p}-milk    → y (700 = empty, 545 = full)
 */
export default function PourArt({ p = 'pour', fill = 700, className = '', title = 'Fresh milk pouring into a glass' }) {
  const id = safeId(useId())
  const glass = 'M78 440 L222 440 L209 690 Q208 703 195 703 L105 703 Q92 703 91 690 Z'
  const drops = [
    { dx: '-34px', dy: '-46px', d: '0s', r: 3.2 },
    { dx: '28px', dy: '-58px', d: '.35s', r: 2.6 },
    { dx: '-18px', dy: '-70px', d: '.8s', r: 2 },
    { dx: '40px', dy: '-34px', d: '1.1s', r: 2.4 },
    { dx: '-46px', dy: '-28px', d: '1.4s', r: 1.8 },
  ]
  return (
    <svg viewBox="0 0 300 720" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id={`${id}s`} x1="0" x2="1">
          <stop offset="0" stopColor="#efe4d0" />
          <stop offset=".45" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#e6d8bf" />
        </linearGradient>
        <linearGradient id={`${id}m`} x1="0" x2="1">
          <stop offset="0" stopColor="#e9dcc4" />
          <stop offset=".35" stopColor="#FFFDF8" />
          <stop offset=".8" stopColor="#f7efe1" />
          <stop offset="1" stopColor="#dccbae" />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".2" stopColor="#fff" stopOpacity=".05" />
          <stop offset=".8" stopColor="#fff" stopOpacity=".02" />
          <stop offset="1" stopColor="#fff" stopOpacity=".22" />
        </linearGradient>
        <radialGradient id={`${id}sh`}>
          <stop offset="0" stopColor="#000" stopOpacity=".45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <path d="M82 444 L218 444 L205.6 688 Q204.6 699 194 699 L106 699 Q95.4 699 94.4 688 Z" />
        </clipPath>
      </defs>

      <ellipse cx="150" cy="706" rx="110" ry="12" fill={`url(#${id}sh)`} />

      {/* Stream */}
      <g className={`${p}-stream`}>
        <path d="M141 -10 C142.5 140 145 330 146.6 600 L153.4 600 C155 330 157.5 140 159 -10 Z" fill={`url(#${id}s)`} />
        <line x1="148.6" y1="-10" x2="149.3" y2="600" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" className="flow" opacity=".9" />
        <line x1="152.2" y1="-10" x2="151.4" y2="600" stroke="#d9c8a8" strokeWidth=".8" className="flow" style={{ animationDuration: '1.1s' }} opacity=".7" />
      </g>

      {/* Milk inside the glass */}
      <g clipPath={`url(#${id}c)`}>
        <g className={`${p}-milk`} transform={`translate(0 ${fill})`}>
          <rect x="60" y="0" width="180" height="320" fill={`url(#${id}m)`} />
          <ellipse cx="150" cy="0" rx="70" ry="5.5" fill="#FFFDF8" />
          <ellipse cx="150" cy="0" rx="52" ry="4" fill="none" stroke="#e3d4b9" strokeWidth="1" className="ripple" />
          <ellipse cx="150" cy="0" rx="52" ry="4" fill="none" stroke="#e3d4b9" strokeWidth="1" className="ripple" style={{ animationDelay: '1.3s' }} />
          {drops.map((d, i) => (
            <circle key={i} cx="150" cy="-2" r={d.r} fill="#FFFDF8" className="drop" style={{ '--dx': d.dx, '--dy': d.dy, animationDelay: d.d }} />
          ))}
        </g>
      </g>

      {/* Glass */}
      <path d={glass} fill={`url(#${id}g)`} stroke="rgba(255,255,255,.55)" strokeWidth="1.6" />
      <path d="M92 452 L104 680" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
      <path d="M206 458 L200 600" stroke="#fff" strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="150" cy="440" rx="72" ry="4.5" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="1.2" />
    </svg>
  )
}
