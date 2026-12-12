import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowUpRight, CheckCheck, X } from 'lucide-react'
import { BRAND, MESSAGES, TOPICS, WHATSAPP_DISPLAY, whatsappLink } from '../config/site'
import { WA_EVENT, WhatsAppIcon } from './ui'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Cinematic WhatsApp popup. Any WhatsApp button calls openWhatsApp(type, el);
 * a gold burst grows from that button, the card rises (a bottom sheet on
 * phones), the welcome message "types" in, and "Let's Talk" opens wa.me with
 * the chosen prefilled message.
 */
export default function WhatsAppPopup() {
  const root = useRef(null)
  const card = useRef(null)
  const burst = useRef(null)
  const origin = useRef({ x: 0, y: 0 })
  const returnFocus = useRef(null)
  const intro = useRef(null)
  const closing = useRef(false)
  const prev = useRef({ stopped: false, overflow: '' })
  const [open, setOpen] = useState(false)
  const [type, setType] = useState('general')

  // Open on request from any WhatsApp button.
  useEffect(() => {
    const onOpen = (e) => {
      const { type: t, from } = e.detail || {}
      setType(MESSAGES[t] ? t : 'general')
      returnFocus.current = from || document.activeElement
      const r = from?.getBoundingClientRect?.()
      origin.current = r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: window.innerWidth - 48, y: window.innerHeight - 48 }
      const glyph = from?.querySelector?.('.wa-glyph')
      if (glyph && !reduced()) gsap.fromTo(glyph, { scale: 1, rotate: 0 }, { scale: 1.45, rotate: -16, duration: .18, ease: 'power2.out', yoyo: true, repeat: 1 })
      setOpen(true)
    }
    window.addEventListener(WA_EVENT, onOpen)
    return () => window.removeEventListener(WA_EVENT, onOpen)
  }, [])

  // Entrance.
  useLayoutEffect(() => {
    if (!open) return
    closing.current = false
    // Remember the scroll state (the mobile menu may already have paused it).
    prev.current = { stopped: !!window.__lenis?.isStopped, overflow: document.documentElement.style.overflow }
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const q = gsap.utils.selector(root)
    const { x, y } = origin.current
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.set(root.current, { autoAlpha: 1 })
    if (reduced()) {
      tl.fromTo([q('.wa-backdrop'), card.current], { opacity: 0 }, { opacity: 1, duration: .25 })
      gsap.set([q('.wa-in'), q('.wa-out'), q('.wa-chip'), q('.wa-cta')], { autoAlpha: 1 })
      gsap.set(q('.wa-typing'), { autoAlpha: 0 })
    } else {
      tl.set(burst.current, { left: x, top: y, xPercent: -50, yPercent: -50 })
        .fromTo(burst.current, { scale: 0, opacity: .95 }, { scale: reach / 20, opacity: 0, duration: 1.2, ease: 'power2.out' }, 0)
        .fromTo(q('.wa-backdrop'), { opacity: 0 }, { opacity: 1, duration: .6 }, .05)
        .fromTo(card.current, { y: 110, opacity: 0, scale: .93, rotateX: 12 }, { y: 0, opacity: 1, scale: 1, rotateX: 0, duration: 1, ease: 'expo.out' }, .12)
        .fromTo(q('.wa-avatar'), { scale: 0, rotate: -140 }, { scale: 1, rotate: 0, duration: 1.1, ease: 'elastic.out(1, .55)' }, .3)
        .fromTo(q('.wa-head-copy > *'), { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, duration: .6 }, .4)
        .fromTo(q('.wa-day'), { opacity: 0 }, { opacity: 1, duration: .4 }, .5)
        .fromTo(q('.wa-typing'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .3 }, .55)
        .to(q('.wa-typing'), { autoAlpha: 0, duration: .2 }, 1.2)
        .fromTo(q('.wa-in'), { autoAlpha: 0, scale: .82, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: .6, ease: 'back.out(1.7)', transformOrigin: '0% 100%' }, 1.25)
        .fromTo(q('.wa-chip'), { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, duration: .45 }, 1.5)
        .fromTo(q('.wa-out'), { autoAlpha: 0, scale: .82, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: .6, ease: 'back.out(1.7)', transformOrigin: '100% 100%' }, 1.65)
        .fromTo(q('.wa-cta'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7 }, 1.55)
    }
    intro.current = tl
    q('.wa-close')[0]?.focus({ preventScroll: true })
    return () => tl.kill()
  }, [open])

  const close = useCallback(() => {
    if (!open || closing.current) return
    closing.current = true
    intro.current?.kill()
    const done = () => {
      gsap.set(root.current, { autoAlpha: 0 })
      document.documentElement.style.overflow = prev.current.overflow
      if (!prev.current.stopped) window.__lenis?.start()
      setOpen(false)
      returnFocus.current?.focus?.({ preventScroll: true })
    }
    if (reduced()) return done()
    gsap.timeline({ onComplete: done })
      .to(card.current, { y: 90, opacity: 0, scale: .95, duration: .45, ease: 'power3.in' })
      .to(root.current.querySelector('.wa-backdrop'), { opacity: 0, duration: .4 }, '<.12')
  }, [open])

  // Esc to close, Tab stays inside the dialog.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') return close()
      if (e.key !== 'Tab') return
      const f = card.current.querySelectorAll('a[href], button:not([disabled])')
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  // Swipe the sheet down to dismiss (touch).
  const drag = useRef(null)
  const onDown = (e) => {
    if (e.pointerType === 'mouse' || e.target.closest('button')) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    drag.current = { y: e.clientY, dy: 0 }
  }
  const onMove = (e) => {
    if (!drag.current) return
    drag.current.dy = Math.max(0, e.clientY - drag.current.y)
    gsap.set(card.current, { y: drag.current.dy })
  }
  const onUp = () => {
    if (!drag.current) return
    const { dy } = drag.current
    drag.current = null
    if (dy > 90) close()
    else gsap.to(card.current, { y: 0, duration: .5, ease: 'expo.out' })
  }

  const pick = (t) => {
    if (t === type) return
    setType(t)
    if (!reduced()) gsap.fromTo(root.current.querySelector('.wa-out'), { scale: .94, opacity: .3 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(2)', transformOrigin: '100% 100%' })
  }

  const onTalk = () => {
    if (!reduced()) gsap.fromTo(root.current.querySelector('.wa-cta-btn'), { scale: .96 }, { scale: 1, duration: .5, ease: 'elastic.out(1, .5)' })
    setTimeout(close, 350)
  }

  return (
    <div ref={root} className="invisible fixed inset-0 z-[95] flex items-end justify-center [perspective:1400px] sm:items-center sm:p-6" style={{ opacity: 0 }} aria-hidden={!open}>
      <div ref={burst} className="pointer-events-none fixed left-0 top-0 h-10 w-10 rounded-full bg-[radial-gradient(circle,#E8CD95_0%,#C7A56A_45%,rgba(199,165,106,0)_72%)] opacity-0" aria-hidden="true" />
      <div className="wa-backdrop absolute inset-0 bg-night/60 backdrop-blur-[6px]" onClick={close} aria-hidden="true" />

      <div
        ref={card}
        role="dialog" aria-modal="true" aria-labelledby="wa-title" aria-describedby="wa-desc"
        className="relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[28px] bg-milk text-forest shadow-[0_50px_120px_-30px_rgba(0,0,0,.7)] will-change-transform sm:max-w-[430px] sm:rounded-[28px]"
      >
        {/* Header */}
        <div className="relative touch-none bg-forest px-5 pb-5 pt-3 text-milk sm:pt-5" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-milk/30 sm:hidden" aria-hidden="true" />
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -right-16 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(199,165,106,.35),transparent_70%)]" />
          </div>
          <div className="relative flex items-center gap-4">
            <div className="wa-avatar relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_0_30px_rgba(37,211,102,.45)]">
              <span className="wa-ring" aria-hidden="true" />
              <span className="wa-ring" style={{ animationDelay: '1.1s' }} aria-hidden="true" />
              <WhatsAppIcon size={28} />
            </div>
            <div className="wa-head-copy min-w-0 flex-1">
              <p id="wa-title" className="font-serif text-2xl leading-tight">Let's talk, over WhatsApp</p>
              <p className="mt-1 flex items-center gap-2 text-[13px] text-milk/70">
                <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                {BRAND.name} · {WHATSAPP_DISPLAY}
              </p>
            </div>
            <button onClick={close} className="wa-close relative -mr-1 grid h-11 w-11 shrink-0 place-items-center self-start rounded-full text-milk/80 transition-colors hover:bg-milk/10 hover:text-milk" aria-label="Close">
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Conversation */}
        <div className="wa-chat min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5" data-lenis-prevent>
          <p className="wa-day mx-auto mb-4 w-max rounded-full bg-milk/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[.12em] text-forest/60 shadow-sm">Today</p>

          <div className="relative mb-4 max-w-[88%]">
            <div className="wa-typing absolute left-0 top-0 flex gap-1.5 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 shadow-sm" aria-hidden="true">
              <i /><i /><i />
            </div>
            <div id="wa-desc" className="wa-in rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-ink shadow-sm">
              <p className="font-serif text-xl text-forest">Namaste 🙏 Welcome to {BRAND.name}.</p>
              <p className="mt-1 text-ink/80">Fresh milk every morning, and Palakova made the slow, traditional way. What would you like to talk about?</p>
              <span className="mt-1 block text-right text-[11px] text-ink/40">now</span>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Topic">
            {TOPICS.map(([t, label]) => (
              <button
                key={t} role="radio" aria-checked={type === t} onClick={() => pick(t)}
                className={`wa-chip min-h-[40px] rounded-full border px-4 text-[14px] font-medium transition-colors duration-300 ${type === t ? 'border-forest bg-forest text-milk' : 'border-forest/25 bg-milk/70 text-forest hover:border-forest/60'}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="wa-out ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#DCF3D0] px-4 py-3 text-[15px] leading-relaxed text-ink shadow-sm">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[.1em] text-forest/55">Your message</span>
            <p aria-live="polite">{MESSAGES[type]}</p>
            <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-ink/40">ready to send <CheckCheck size={14} className="text-[#34B7F1]" aria-hidden="true" /></span>
          </div>
        </div>

        {/* Action */}
        <div className="wa-cta border-t border-forest/10 bg-milk px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-5 sm:pb-5">
          <a
            href={whatsappLink(type)} target="_blank" rel="noopener noreferrer" onClick={onTalk}
            className="wa-cta-btn btn btn-gold wa-sheen w-full !min-h-[56px] text-base"
          >
            <WhatsAppIcon size={20} />
            <span>Let's Talk</span>
            <ArrowUpRight size={18} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
          </a>
          <p className="mt-3 text-center text-[12.5px] text-ink/55">Opens WhatsApp with your message ready. Nothing is sent until you tap send.</p>
        </div>
      </div>
    </div>
  )
}
