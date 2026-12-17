import { useEffect, useRef, useState } from 'react'
import { ADDRESS, BRAND, PRICE_LIST, WHATSAPP_DISPLAY, rupees, whatsappLink } from '../config/site'
import { WhatsAppButton, WhatsAppIcon, openWhatsApp, scrollToId, waClick } from './ui'
import { ASSETS } from '../config/assets'

/** Slow marquee band between chapters. */
export function Marquee() {
  const items = ['Fresh milk', 'Traditional Palakova', 'Made with care', 'Shared with love']
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-forest/10 bg-gold py-5 text-night" aria-hidden="true">
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-center font-serif text-3xl italic sm:text-4xl">
                <span className="px-8">{t}</span>
                <svg width="14" height="18" viewBox="0 0 14 18"><path d="M7 1C4 6 2 9 2 12a5 5 0 0 0 10 0c0-3-2-6-5-11z" fill="currentColor" /></svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Desktop chapter indicator. */
export function ChapterRail({ chapter }) {
  return (
    <div className={`pointer-events-none fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 rotate-180 items-center gap-3 mix-blend-difference [writing-mode:vertical-rl] transition-opacity duration-700 xl:flex ${chapter ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
      <span className="h-10 w-px bg-milk" />
      <span className="font-serif text-base italic text-milk">{chapter}</span>
    </div>
  )
}

/** Floating WhatsApp launcher: glowing button that opens the popup. */
export function FloatingWhatsApp() {
  const [show, setShow] = useState(false)
  const [peek, setPeek] = useState(false)
  const peeked = useRef(false)

  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // The first time it appears, a small greeting peeks out (the touch
  // equivalent of the desktop hover label), then tucks away.
  useEffect(() => {
    if (!show || peeked.current) return
    peeked.current = true
    const a = setTimeout(() => setPeek(true), 900)
    const b = setTimeout(() => setPeek(false), 5200)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [show])

  return (
    <div className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-50 flex items-center gap-3 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:right-6 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-8 opacity-0'}`}>
      <button
        onClick={(e) => { setPeek(false); openWhatsApp('general', e.currentTarget) }}
        aria-haspopup="dialog"
        aria-label="Chat with us on WhatsApp"
        tabIndex={show ? 0 : -1}
        className="group peer relative order-2 grid h-[60px] w-[60px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-10px_rgba(37,211,102,.65)] ring-2 ring-gold/50 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:scale-110 active:scale-95"
      >
        <span className="wa-ring" aria-hidden="true" />
        <span className="wa-ring" style={{ animationDelay: '1.3s' }} aria-hidden="true" />
        <WhatsAppIcon size={30} className="relative transition-transform duration-500 group-hover:rotate-[-12deg]" />
      </button>
      <span
        className={`order-1 rounded-full bg-milk px-4 py-2.5 text-[14px] font-medium text-forest shadow-[0_18px_40px_-14px_rgba(21,17,12,.55)] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] peer-hover:translate-x-0 peer-hover:opacity-100 ${peek ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-3 opacity-0'}`}
        aria-hidden="true"
      >
        Namaste! Let's talk 👋
      </span>
    </div>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer data-tone="dark" className="relative overflow-hidden bg-forest text-milk">
      <div className="mx-auto max-w-[1400px] px-5 pb-28 pt-24 sm:px-8 sm:pb-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.3fr)]">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="max-w-[18ch] font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">{BRAND.tagline}</p>
            <WhatsAppButton type="general" className="mt-8" />
          </div>
          <nav aria-label="Footer">
            <p className="font-serif text-lg italic text-gold">The story</p>
            <ul className="mt-4 space-y-2 text-[15px] text-milk/80">
              {[['story', 'The Beginning'], ['prices', 'Price list'], ['palakova', 'The Art of Palakova'], ['products', 'Our products']].map(([id, l]) => (
                <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollToId(id) }} className="hover:text-gold">{l}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-serif text-lg italic text-gold">Order</p>
            <ul className="mt-4 space-y-2 text-[15px] text-milk/80">
              <li><a href={whatsappLink('milk')} onClick={waClick('milk')} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Fresh milk on WhatsApp</a></li>
              <li><a href={whatsappLink('palakova')} onClick={waClick('palakova')} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Palakova on WhatsApp</a></li>
              <li><a href={whatsappLink('general')} onClick={waClick('general')} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{WHATSAPP_DISPLAY}</a></li>
              <li className="text-milk/60">{PRICE_LIST.map((p) => `${p.name} ${p.sizes.length > 1 ? 'from ' : ''}${rupees(p.sizes[0][1])}`).join(' · ')}</li>
            </ul>
          </div>
          <div>
            <p className="font-serif text-lg italic text-gold">Visit us</p>
            <address className="mt-4 text-[15px] not-italic leading-relaxed text-milk/80">
              {ADDRESS.lines.map((l) => <span key={l} className="block">{l}</span>)}
            </address>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS.map)}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1 text-[15px] underline decoration-gold/70 underline-offset-4 hover:text-gold">Find us on Google Maps</a>
          </div>
        </div>
        <p className="mt-20 select-none text-center font-serif text-[22vw] font-semibold leading-[.8] tracking-[0.06em] text-milk/[.07]" aria-hidden="true">{BRAND.name}</p>
        <Credits />
        <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-milk/15 pt-6 text-sm sm:pr-20 text-milk/60">
          <span>© {year} {BRAND.name}</span>
          <span className="font-serif italic">{BRAND.concept}</span>
        </div>
      </div>
    </footer>
  )
}

/** Photo credits, built from the `credit` field of each slot in assets.js. */
function Credits() {
  const seen = new Set()
  const list = Object.values(ASSETS).filter((a) => a.src && a.credit && !seen.has(a.credit.url) && seen.add(a.credit.url))
  if (!list.length) return null
  return (
    <p className="mt-6 text-xs leading-relaxed text-milk/50">
      Photography:{' '}
      {list.map((a, i) => (
        <span key={a.credit.url}>
          <a href={a.credit.url} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-gold hover:underline">{a.credit.name}</a>
          {a.credit.source ? ` / ${a.credit.source}` : ''}{i < list.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  )
}
