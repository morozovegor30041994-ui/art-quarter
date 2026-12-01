import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  )
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    let mx = -100
    let my = -100
    let rx = mx
    let ry = my
    let id
    const move = (e) => {
      mx = e.clientX
      my = e.clientY
      dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`
    }
    const over = (e) => {
      const el = e.target instanceof Element ? e.target : null
      const labelEl = el?.closest('[data-cursor-label]')
      const hover = el?.closest('a, button, select, label, [data-cursor]')
      ring.current.classList.toggle('is-hover', !!hover && !labelEl)
      ring.current.classList.toggle('has-label', !!labelEl)
      ring.current.dataset.label = labelEl ? labelEl.dataset.cursorLabel : ''
    }
    const down = () => ring.current.classList.add('is-down')
    const up = () => ring.current.classList.remove('is-down')
    const leave = () => ring.current.classList.add('is-out')
    const enter = () => ring.current.classList.remove('is-out')
    const loop = () => {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('mouseleave', leave)
    document.addEventListener('mouseenter', enter)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('mouseleave', leave)
      document.removeEventListener('mouseenter', enter)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden>
        <span />
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  )
}
