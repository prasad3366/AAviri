import { useId } from 'react'
import { safeId } from '../ui'

const BODY = 'M96 46 L144 46 L144 76 C144 100 176 116 182 156 L190 420 Q190 452 160 454 L80 454 Q50 452 50 420 L58 156 C64 116 96 100 96 76 Z'

/** Classic glass milk bottle with a kraft cap and label. */
export default function MilkBottle({ className = '', label = 'AAVIRI', title = 'A glass bottle of fresh milk' }) {
  const id = safeId(useId())
  return (
    <svg viewBox="0 0 240 480" className={className} role="img" aria-label={title}>
      <defs>
        <linearGradient id={`${id}m`} x1="0" x2="1">
          <stop offset="0" stopColor="#e4d6bc" />
          <stop offset=".3" stopColor="#FFFDF8" />
          <stop offset=".75" stopColor="#f8f0e2" />
          <stop offset="1" stopColor="#d6c4a5" />
        </linearGradient>
        <radialGradient id={`${id}s`}>
          <stop offset="0" stopColor="#2a1a10" stopOpacity=".4" />
          <stop offset="1" stopColor="#2a1a10" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}c`}><path d={BODY} /></clipPath>
      </defs>
      <ellipse cx="120" cy="458" rx="96" ry="12" fill={`url(#${id}s)`} />
      <g clipPath={`url(#${id}c)`}>
        <rect x="40" y="0" width="160" height="480" fill="#fff" opacity=".15" />
        <rect x="40" y="118" width="160" height="360" fill={`url(#${id}m)`} />
        <ellipse cx="120" cy="118" rx="40" ry="4" fill="#fff" />
      </g>
      <path d={BODY} fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="2" />
      <path d="M66 170 L60 410" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
      <path d="M172 180 L177 330" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".35" />
      <rect x="90" y="24" width="60" height="26" rx="4" fill="#C7A56A" />
      <rect x="90" y="40" width="60" height="4" fill="#6D4934" opacity=".5" />
      <path d="M90 50 Q120 58 150 50" stroke="#6D4934" strokeWidth="1.2" fill="none" />
      <rect x="56" y="250" width="128" height="86" fill="#F6F0E6" />
      <rect x="62" y="256" width="116" height="74" fill="none" stroke="#233B2B" strokeWidth=".8" />
      <text x="120" y="292" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="24" fontWeight="600" fill="#233B2B" letterSpacing="3">{label}</text>
      <text x="120" y="314" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="14" fill="#6D4934">fresh milk</text>
    </svg>
  )
}
