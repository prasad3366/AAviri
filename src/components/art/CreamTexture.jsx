import { useId } from 'react'
import { safeId } from '../ui'

/** Macro close-up of silky milk, rendered once by an SVG lighting filter. */
export default function CreamTexture({ seed = 2, freq = '0.008 0.016', className = '' }) {
  const id = safeId(useId())
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
      <defs>
        <filter id={`${id}f`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="3" seed={seed} />
          <feDiffuseLighting surfaceScale="7" lightingColor="#fffaf0">
            <feDistantLight azimuth="215" elevation="40" />
          </feDiffuseLighting>
          <feColorMatrix type="matrix" values=".95 0 0 0 .05  0 .92 0 0 .05  0 0 .84 0 .06  0 0 0 0 1" />
        </filter>
        <radialGradient id={`${id}r`} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#6D4934" stopOpacity=".28" />
        </radialGradient>
        <clipPath id={`${id}c`}><circle cx="150" cy="150" r="150" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width="300" height="300" filter={`url(#${id}f)`} />
        <rect width="300" height="300" fill={`url(#${id}r)`} />
      </g>
    </svg>
  )
}
