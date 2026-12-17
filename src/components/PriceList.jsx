import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { PRICE_LIST, orderMessage, rupees, whatsappLink } from '../config/site'
import { Lines, WhatsAppIcon, openWhatsApp } from './ui'

// Card photos (public/media/products/). `position` picks the crop;
// `zoom` trims the ghee photo's white feathered border.
const PHOTOS = {
  palakova: { src: 'media/products/palakova.webp', alt: 'A plate piled high with homemade Palakova', position: '50% 62%' },
  paneer: { src: 'media/products/paneer.webp', alt: 'Cubes of fresh paneer on a wooden board', position: '50% 45%' },
  ghee: { src: 'media/products/ghee.webp', alt: 'Golden ghee in a clay pot, with a wooden spoon lifting a scoop', position: '50% 50%', zoom: 1.22 },
}
const BASE = import.meta.env.BASE_URL

/** Price list: one card per product, with pack sizes and a WhatsApp order button. */
export default function PriceList() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.pl-title .line > span', { yPercent: 115, stagger: .12, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.pl-title', start: 'top 85%' } })
      gsap.from('.pl-intro', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.pl-title', start: 'top 85%' } })
      gsap.utils.toArray('.pl-card', root.current).forEach((el, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%' } })
        tl.from(el, { y: 80, opacity: 0, rotate: i % 2 ? 1.5 : -1.5, duration: 1.2, ease: 'expo.out', delay: (i % 3) * .1, clearProps: 'transform' })
          .fromTo(el.querySelector('.pl-frame'), { clipPath: 'inset(100% 0% 0% 0% round 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', duration: 1.2, ease: 'expo.inOut' }, '<')
          .from(el.querySelector('.pl-art'), { scale: 1.3, rotate: -6, duration: 1.6, ease: 'expo.out' }, '<.2')
          .from(el.querySelectorAll('.pl-reveal'), { y: 20, opacity: 0, stagger: .07, duration: .8, ease: 'power3.out', clearProps: 'transform' }, '<.25')
      })
    })
  }, { scope: root })

  return (
    <section id="prices" ref={root} data-tone="light" data-chapter="II · From Our Kitchen" className="relative bg-cream py-28 text-forest sm:py-36" aria-labelledby="pl-title">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end">
          <div>
            <p className="chapter-label text-brown">Chapter two — The price list</p>
            <h2 id="pl-title" className="pl-title mt-5 text-[clamp(2.4rem,5.6vw,5.4rem)] leading-[.96]">
              <Lines lines={['From our kitchen,']} />
              <span className="line"><span className="italic text-brown">at honest prices.</span></span>
            </h2>
          </div>
          <p className="pl-intro max-w-[38ch] text-[17px] leading-relaxed text-ink/70">
            Pick a pack, add your name, phone and delivery address, and your order goes straight to us on WhatsApp.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:mt-20 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PRICE_LIST.map((item) => <Card key={item.key} item={item} />)}
        </ul>
      </div>
    </section>
  )
}

function Card({ item }) {
  const [pick, setPick] = useState(0)
  const priceEl = useRef(null)
  const shown = useRef(item.sizes[0][1])
  const [size, price] = item.sizes[pick]
  const photo = PHOTOS[item.key]
  const order = { name: item.name, size, price }
  const msg = orderMessage(order)

  // Count the price up/down to the chosen pack. The span's React children
  // never change, so GSAP can own its text.
  const choose = (k) => {
    if (k === pick) return
    setPick(k)
    const to = item.sizes[k][1]
    const o = { v: shown.current }
    shown.current = to
    const set = () => { if (priceEl.current) priceEl.current.textContent = rupees(Math.round(o.v)) }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { o.v = to; return set() }
    gsap.to(o, { v: to, duration: .7, ease: 'power3.out', onUpdate: set })
    gsap.fromTo(priceEl.current, { y: -6 }, { y: 0, duration: .5, ease: 'back.out(3)' })
  }

  return (
    <li className="pl-card group flex flex-col rounded-[24px] bg-milk p-3 shadow-[0_30px_70px_-40px_rgba(109,73,52,.55)] ring-1 ring-forest/[.06] transition-[translate,box-shadow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:shadow-[0_45px_90px_-40px_rgba(109,73,52,.7)]">
      <div className="pl-frame relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#e9dcc4]">
        <div className="h-full w-full transition-[scale] duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06] group-active:scale-[1.04]">
          <div className="pl-art h-full w-full">
            {photo && (
              <img
                src={BASE + photo.src} alt={photo.alt} loading="lazy" decoding="async" draggable="false"
                className="h-full w-full object-cover" style={{ objectPosition: photo.position, scale: photo.zoom ?? 1 }}
              />
            )}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-night/35 to-transparent" aria-hidden="true" />
        <span className="absolute left-4 top-4 rounded-full bg-night/35 px-3 py-1 text-[12px] font-semibold uppercase tracking-[.12em] text-milk backdrop-blur-sm">
          {item.sizes.length > 1 ? `${item.sizes.length} sizes` : item.sizes[0][0]}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
        <div className="pl-reveal flex items-baseline justify-between gap-4">
          <h3 className="text-[clamp(2rem,3vw,2.6rem)] leading-none">{item.name}</h3>
          <p className="shrink-0 font-serif text-[2rem] leading-none text-brown" aria-live="polite">
            <span ref={priceEl} className="inline-block lining-nums tabular-nums">{rupees(item.sizes[0][1])}</span>
          </p>
        </div>
        <p className="pl-reveal mt-3 text-[15px] leading-relaxed text-ink/65">{item.note}</p>

        <div className="pl-reveal mt-6 flex flex-wrap gap-2" role="radiogroup" aria-label={`${item.name} pack size`}>
          {item.sizes.map(([s, p], k) => (
            <button
              key={s} role="radio" aria-checked={k === pick} onClick={() => choose(k)}
              className={`min-h-[44px] rounded-full border px-4 text-[14px] font-semibold transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] active:scale-95 ${k === pick ? 'border-forest bg-forest text-milk shadow-[0_10px_24px_-12px_rgba(35,59,43,.8)]' : 'border-forest/20 text-forest hover:border-forest/60'}`}
            >
              {s} <span className={k === pick ? 'text-gold' : 'text-forest/50'}>· {rupees(p)}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto pt-7">
        <a
          href={whatsappLink(item.key, msg)} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog"
          onClick={(e) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
            e.preventDefault(); openWhatsApp(item.key, e.currentTarget, order)
          }}
          className="pl-reveal btn btn-forest w-full"
        >
          <WhatsAppIcon size={18} />
          <span>Order on WhatsApp</span>
          <ArrowUpRight size={16} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
        </a>
        </div>
      </div>
    </li>
  )
}
