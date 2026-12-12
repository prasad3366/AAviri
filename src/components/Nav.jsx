import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { BRAND } from '../config/site'
import { WhatsAppButton, WhatsAppIcon, openWhatsApp, scrollToId } from './ui'

const LINKS = [
  ['story', 'Our story'],
  ['prices', 'Prices'],
  ['palakova', 'Palakova'],
  ['products', 'Products'],
]

export default function Nav({ tone = 'dark' }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    window.__lenis?.stop()
    return () => { window.removeEventListener('keydown', esc); window.__lenis?.start() }
  }, [open])

  const light = tone === 'light' && !open
  const go = (id) => { setOpen(false); setTimeout(() => scrollToId(id), 30) }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${light ? 'text-forest' : 'text-milk'}`}>
      <div className={`absolute inset-0 -z-10 transition-opacity duration-700 ${scrolled && !open ? 'opacity-100' : 'opacity-0'} ${light ? 'bg-cream/75' : 'bg-night/40'} backdrop-blur-md`} />
      <nav className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 sm:px-8" aria-label="Main">
        <button onClick={() => go('top')} className="font-serif text-2xl font-semibold tracking-[0.28em]" aria-label={`${BRAND.name}, back to top`}>
          {BRAND.name}
        </button>
        <ul className="hidden items-center gap-9 text-sm font-medium lg:flex">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id) }} className="group relative py-2">
                {label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <WhatsAppButton type="general" label="Order" variant={light ? 'forest' : 'gold'} className="!hidden !min-h-[44px] !px-5 sm:!inline-flex" />
          <button
            onClick={(e) => openWhatsApp('general', e.currentTarget)}
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors duration-500 active:scale-95 sm:hidden ${light ? 'bg-forest text-milk' : 'bg-gold text-night'}`}
            aria-haspopup="dialog" aria-label="Order on WhatsApp"
          >
            <WhatsAppIcon size={20} />
          </button>
          <button className="grid h-11 w-11 place-items-center lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={`fixed inset-0 top-0 -z-20 flex flex-col justify-between bg-forest px-6 pb-10 pt-28 text-milk transition-[clip-path] duration-700 ease-[cubic-bezier(.22,1,.36,1)] lg:hidden ${open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'}`} aria-hidden={!open}>
        <ul className="space-y-2">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} tabIndex={open ? 0 : -1} onClick={(e) => { e.preventDefault(); go(id) }} className="block py-2 font-serif text-5xl">{label}</a>
            </li>
          ))}
        </ul>
        <div className="space-y-4">
          <p className="font-serif text-xl italic text-milk/70">{BRAND.tagline}</p>
          <WhatsAppButton type="general" className="w-full" />
        </div>
      </div>
    </header>
  )
}
