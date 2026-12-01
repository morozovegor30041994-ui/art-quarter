import Lenis from 'lenis'

let lenis = null
let locks = 0

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initScroll() {
  if (reducedMotion()) return () => {}
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
  let id
  const raf = (t) => {
    lenis.raf(t)
    id = requestAnimationFrame(raf)
  }
  id = requestAnimationFrame(raf)
  return () => {
    cancelAnimationFrame(id)
    lenis.destroy()
    lenis = null
  }
}

export function scrollToId(id) {
  if (id === '#top') {
    if (lenis) lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.querySelector(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -60 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function lockScroll(lock) {
  locks = Math.max(0, locks + (lock ? 1 : -1))
  const locked = locks > 0
  if (lenis) locked ? lenis.stop() : lenis.start()
  document.documentElement.classList.toggle('is-locked', locked)
}
