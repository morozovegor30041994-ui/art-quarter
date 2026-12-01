import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { CATEGORIES } from '../data'
import { IMG } from '../images'
import { EASE, Eyebrow, Reveal, SplitLines } from './ui'

export default function Services({ onBook }) {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const [hover, setHover] = useState(false)
  const cat = CATEGORIES.find((c) => c.id === active)
  const listRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 150, damping: 20, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 150, damping: 20, mass: 0.4 })

  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = listRef.current.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
  }

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section__head">
          <div>
            <Eyebrow>Услуги и цены</Eyebrow>
            <SplitLines className="h2" lines={['Прайс', <em key="e">барбершопа</em>]} />
          </div>
          <Reveal as="p" className="section__lead" delay={0.15}>
            Широкий спектр услуг, созданных специально для мужчин, — по честным и понятным ценам. Нажмите на услугу,
            чтобы записаться.
          </Reveal>
        </div>

        <Reveal className="tabs" role="tablist" y={20}>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active === c.id}
              className={`tab ${active === c.id ? 'is-active' : ''}`}
              onClick={() => setActive(c.id)}
            >
              {active === c.id && <motion.span layoutId="tab-pill" className="tab__pill" transition={{ duration: 0.6, ease: EASE }} />}
              <span className="tab__label">{c.title}</span>
              <sup>{c.items.length}</sup>
            </button>
          ))}
        </Reveal>

        <div
          className="plist"
          ref={listRef}
          onPointerMove={move}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
          onPointerLeave={() => setHover(false)}
        >
          <motion.div
            className="plist__preview"
            style={{ x: sx, y: sy }}
            animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6 }}
            transition={{ duration: 0.4, ease: EASE }}
            aria-hidden
          >
            <AnimatePresence mode="popLayout">
              <motion.img
                key={cat.image}
                src={IMG[cat.image]}
                alt=""
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </AnimatePresence>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.ul key={active} className="plist__list" initial="hidden" animate="show" exit="exit">
              {cat.items.map((s, i) => (
                <motion.li
                  key={s.name}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: i * 0.06 } },
                    exit: { opacity: 0, y: -16, transition: { duration: 0.25, delay: i * 0.03 } },
                  }}
                >
                  <button
                    type="button"
                    className="prow"
                    onClick={() => onBook(cat.id === 'promo' ? '' : s.name)}
                    data-cursor-label="Записаться"
                  >
                    <span className="prow__n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="prow__main">
                      <span className="prow__name">{s.name}</span>
                      <span className="prow__desc">{s.desc}</span>
                    </span>
                    <span className="prow__price">{s.price}</span>
                    <span className="prow__plus" aria-hidden>
                      <svg viewBox="0 0 24 24">
                        <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.3" />
                      </svg>
                    </span>
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
