import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Droplets, Leaf, Sparkles, Heart } from 'lucide-react'
import MilkBottle from './art/MilkBottle'
import PalakovaPlate from './art/PalakovaPlate'
import { has } from '../config/assets'
import { PRICE_LIST, rupees } from '../config/site'
import Photo from './Photo'
import { Lines, WhatsAppButton } from './ui'

const PRODUCTS = [
  {
    key: 'milk', name: 'Fresh Milk', kicker: 'For every morning',
    points: [[Droplets, 'Daily freshness'], [Leaf, 'Natural goodness']],
    cta: 'Enquire about milk', slot: 'freshMilkProduct', bg: 'bg-[radial-gradient(ellipse_at_50%_70%,#fff8ea_0%,#ead8b8_60%,#d9c09a_100%)]',
    art: (
      <div className="flex h-full items-end justify-center gap-[4%] pb-[8%]">
        <MilkBottle className="h-[70%] w-auto" />
        <MilkBottle className="h-[56%] w-auto opacity-95" />
      </div>
    ),
  },
  {
    key: 'palakova', name: 'Traditional Palakova', kicker: 'For every celebration',
    points: [[Heart, 'Homemade traditional sweet'], [Sparkles, 'Rich creamy texture']],
    cta: 'Order Palakova', slot: 'palakovaProduct', bg: 'bg-[radial-gradient(ellipse_at_50%_50%,#5d3c24_0%,#2e1f13_70%,#1c140c_100%)]',
    art: <div className="flex h-full items-center justify-center p-[8%]"><PalakovaPlate className="h-full w-auto max-w-full" /></div>,
  },
]

/** Chapter IV — the products, presented like a campaign spread. */
export default function Kitchen() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.k-title .line > span', {
        yPercent: 115, stagger: .12, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.k-title', start: 'top 80%' },
      })
      gsap.utils.toArray('.k-item').forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%' } })
        tl.fromTo(el.querySelector('.k-frame'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' })
          .from(el.querySelector('.k-art'), { scale: 1.25, duration: 1.8, ease: 'expo.out' }, '<.2')
          .from(el.querySelectorAll('.k-reveal'), { y: 30, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out' }, '<.3')
        gsap.to(el.querySelector('.k-art'), { yPercent: -6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
  }, { scope: root })

  return (
    <section id="products" ref={root} data-tone="light" data-chapter="IV · From Our Kitchen" className="relative bg-cream py-28 text-forest sm:py-36" aria-labelledby="ch4-title">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end">
          <div>
            <p className="chapter-label text-brown">Chapter four — From Our Kitchen to Your Home</p>
            <h2 id="ch4-title" className="k-title mt-5 text-[clamp(2.6rem,6.4vw,6.2rem)] leading-[.96]">
              <Lines lines={['Made with care.']} />
              <span className="line"><span className="italic text-brown">Shared with love.</span></span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-[17px] leading-relaxed text-ink/70">
            Simple things, made the way they always have been. See the price list above, or message us on WhatsApp for today's availability.
          </p>
        </div>

        <div className="mt-20 space-y-24 sm:mt-28 sm:space-y-32">
          {PRODUCTS.map((p, i) => (
            <article key={p.key} className="k-item grid items-center gap-10 lg:grid-cols-2 lg:gap-20" aria-labelledby={`p-${p.key}`}>
              <div className={`k-frame group relative aspect-[4/5] overflow-hidden rounded-[2px] sm:aspect-[5/4] lg:aspect-[4/5] ${p.bg} ${i % 2 ? 'lg:order-2' : ''}`}>
                <div className="k-art h-full w-full transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
                  {has(p.slot) ? <Photo slot={p.slot} sizes="(min-width: 1024px) 45vw, 92vw" /> : p.art}
                </div>
                <span className={`absolute left-5 top-5 font-serif text-lg italic ${p.key === 'palakova' || has(p.slot) ? 'text-milk/90 [text-shadow:0_1px_12px_rgba(0,0,0,.45)]' : 'text-brown'}`}>{p.kicker}</span>
              </div>
              <div className={i % 2 ? 'lg:order-1 lg:justify-self-end' : ''}>
                <h3 id={`p-${p.key}`} className="k-reveal text-[clamp(2.4rem,4.6vw,4.2rem)]">{p.name}</h3>
                <ul className="mt-8 border-t border-forest/15">
                  {p.points.map(([Icon, label]) => (
                    <li key={label} className="k-reveal flex items-center gap-4 border-b border-forest/15 py-4 text-lg">
                      <Icon size={20} strokeWidth={1.5} className="text-brown" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
                <p className="k-reveal mt-6 text-[15px] text-ink/65">{p.key === 'palakova' ? `From ${rupees(PRICE_LIST[0].sizes[0][1])} for ${PRICE_LIST[0].sizes[0][0]}. All sizes are in the price list above.` : 'Contact us for availability and pricing.'}</p>
                <WhatsAppButton type={p.key} label={p.cta} variant="forest" className="k-reveal mt-8" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
