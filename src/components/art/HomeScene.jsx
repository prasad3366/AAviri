import PalakovaPlate from './PalakovaPlate'

/** Warm home table by a window: a glass of milk and Palakova on a plate. */
export default function HomeScene() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full -scale-x-100">
        <defs>
          <linearGradient id="hWall" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3a2617" />
            <stop offset=".45" stopColor="#6D4934" />
            <stop offset="1" stopColor="#2b1c11" />
          </linearGradient>
          <linearGradient id="hBeam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe3a8" stopOpacity=".75" />
            <stop offset="1" stopColor="#ffe3a8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hTable" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a5a36" />
            <stop offset="1" stopColor="#3b2416" />
          </linearGradient>
          <linearGradient id="hWin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff1cf" />
            <stop offset="1" stopColor="#f2c97e" />
          </linearGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#hWall)" />
        <g transform="translate(130 90)">
          <rect width="300" height="380" fill="url(#hWin)" />
          <g stroke="#3a2617" strokeWidth="14" fill="none">
            <rect width="300" height="380" />
            <line x1="150" y1="0" x2="150" y2="380" />
            <line x1="0" y1="190" x2="300" y2="190" />
          </g>
          <path d="M-30 -10 Q40 120 -10 400 L-30 400 Z" fill="#2b1c11" opacity=".9" />
        </g>
        <path className="beam" d="M130 90 L430 90 L1100 640 L520 640 Z" fill="url(#hBeam)" style={{ mixBlendMode: 'screen' }} />
        <path className="beam" d="M280 280 L430 280 L900 640 L640 640 Z" fill="url(#hBeam)" opacity=".5" style={{ animationDelay: '2s', mixBlendMode: 'screen' }} />
        <rect x="0" y="600" width="1200" height="200" fill="url(#hTable)" />
        <rect x="0" y="600" width="1200" height="3" fill="#c7a56a" opacity=".5" />
        <path d="M120 640 L480 626 L520 700 L90 716 Z" fill="#F6F0E6" opacity=".85" />
      </svg>
    </div>
  )
}

export function HomeStill() {
  return (
    <div className="relative mx-auto flex w-full max-w-[520px] items-end justify-center gap-4">
      <svg viewBox="0 0 120 200" className="w-[24%] shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="hsMilk" x1="0" x2="1">
            <stop offset="0" stopColor="#e6d7bb" /><stop offset=".35" stopColor="#FFFDF8" /><stop offset="1" stopColor="#dccbae" />
          </linearGradient>
        </defs>
        <ellipse cx="60" cy="194" rx="50" ry="6" fill="#000" opacity=".35" />
        <path d="M18 40 L102 40 L95 186 Q94 192 88 192 L32 192 Q26 192 25 186 Z" fill="url(#hsMilk)" />
        <path d="M14 10 L106 10 L95 186 Q94 192 88 192 L32 192 Q26 192 25 186 Z" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.6)" strokeWidth="1.5" />
        <ellipse cx="60" cy="40" rx="42" ry="3.5" fill="#FFFDF8" />
        <path d="M24 20 L32 180" stroke="#fff" strokeWidth="3" opacity=".5" strokeLinecap="round" />
      </svg>
      <PalakovaPlate count={5} className="w-[64%] shrink-0 [transform:perspective(900px)_rotateX(52deg)] origin-bottom" title="Palakova on a plate" />
    </div>
  )
}
