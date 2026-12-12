import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Beginning from './components/Beginning'
import ArtOfPalakova from './components/ArtOfPalakova'
import Kitchen from './components/Kitchen'
import Closing from './components/Closing'
import PriceList from './components/PriceList'
import { ChapterRail, FloatingWhatsApp, Footer, Marquee } from './components/Extras'
import WhatsAppPopup from './components/WhatsAppPopup'

gsap.registerPlugin(ScrollTrigger, useGSAP)
// Phones resize the viewport when the address bar shows/hides; don't
// recalculate every pinned section (and jump) when that happens.
ScrollTrigger.config({ ignoreMobileResize: true })

export default function App() {
  const [revealed, setRevealed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [tone, setTone] = useState('dark')
  const [chapter, setChapter] = useState(null)

  // Smooth scrolling (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    lenis.stop()
    return () => { gsap.ticker.remove(raf); lenis.destroy(); window.__lenis = null }
  }, [])

  useEffect(() => {
    if (!revealed) return
    window.__lenis?.start()
    document.documentElement.style.overflow = ''
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [revealed])

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    window.scrollTo(0, 0)
  }, [])

  // Nav colour + chapter rail follow the section under the header.
  useEffect(() => {
    if (!revealed) return
    const triggers = [...document.querySelectorAll('[data-tone]')].map((el) =>
      ScrollTrigger.create({
        trigger: el, start: 'top 40px', end: 'bottom 40px',
        onToggle: (s) => { if (s.isActive) { setTone(el.dataset.tone); setChapter(el.dataset.chapter || null) } },
      }),
    )
    return () => triggers.forEach((t) => t.kill())
  }, [revealed])

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[90] -translate-y-24 rounded-full bg-milk px-5 py-3 text-forest focus:translate-y-0">Skip to content</a>
      {!loaded && <Loader onReveal={() => setRevealed(true)} onDone={() => setLoaded(true)} />}
      <Nav tone={tone} />
      <main id="main">
        <Hero ready={revealed} />
        <Beginning />
        <PriceList />
        <Marquee />
        <ArtOfPalakova />
        <Kitchen />
        <Closing />
      </main>
      <Footer />
      <ChapterRail chapter={chapter} />
      <FloatingWhatsApp />
      <WhatsAppPopup />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
