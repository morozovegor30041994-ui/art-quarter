import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { scrollToId } from '../scroll'

export const EASE = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 40, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

export function SplitLines({ lines, className = '', delay = 0, as = 'h2', animate }) {
  const M = motion[as]
  const trigger =
    animate === undefined
      ? { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
      : { animate: animate ? 'show' : 'hidden' }
  return (
    <M className={className} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <motion.span
            className="line__inner"
            variants={{
              hidden: { y: '115%' },
              show: { y: '0%', transition: { duration: 1.2, ease: EASE, delay: delay + i * 0.1 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </M>
  )
}

export function Eyebrow({ children, className = '' }) {
  return (
    <Reveal className={`eyebrow ${className}`} y={16}>
      <span className="eyebrow__dash" />
      {children}
    </Reveal>
  )
}

export function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.25 })
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.25 })
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div ref={ref} className={`magnetic ${className}`} style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.div>
  )
}

export function Button({ children, variant = 'primary', small, href, onClick, className = '', ...rest }) {
  const cls = `btn btn--${variant} ${small ? 'btn--sm' : ''} ${className}`
  const inner = (
    <>
      <span className="btn__fill" />
      <span className="btn__text" data-text={children}>
        {children}
      </span>
      <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden>
        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </>
  )
  if (href) {
    const internal = href.startsWith('#')
    return (
      <a
        href={href}
        className={cls}
        target={internal || href.startsWith('tel:') ? undefined : '_blank'}
        rel="noreferrer"
        onClick={(e) => {
          if (internal) {
            e.preventDefault()
            scrollToId(href)
          }
          onClick?.(e)
        }}
        {...rest}
      >
        {inner}
      </a>
    )
  }
  return (
    <button type="button" className={cls} onClick={onClick} {...rest}>
      {inner}
    </button>
  )
}
