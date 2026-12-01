import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { IMG } from '../images'
import { ADDRESS, HOURS, PHONE, PHONE_HREF } from '../data'
import { Button, EASE, Magnetic, SplitLines } from './ui'

function Badge({ onClick }) {
  const text = 'Территория искусства и брутальности · Арт Квартал · '
  return (
    <button type="button" className="badge" onClick={onClick} data-cursor-label="Запись" aria-label="Записаться">
      <svg viewBox="0 0 200 200" className="badge__ring">
        <defs>
          <path id="badgePath" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#badgePath" startOffset="0" textLength="486" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="badge__core">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </span>
    </button>
  )
}

export default function Hero({ ready, onBook }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const lift = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])

  const show = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.1, ease: EASE, delay },
  })

  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div className="hero__bg" style={{ y, scale }}>
        <motion.img
          src={IMG.hero}
          alt="Интерьер барбершопа"
          initial={{ scale: 1.35, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 2.4, ease: EASE }}
        />
      </motion.div>
      <div className="hero__shade" />

      <motion.div className="hero__content container" style={{ opacity: fade, y: lift }}>
        <motion.p className="eyebrow" {...show(0.1)}>
          <span className="eyebrow__dash" />
          Барбершоп в Коломне
        </motion.p>
        <SplitLines
          as="h1"
          className="hero__title"
          lines={[
            'Искусство',
            <em key="i">мужского</em>,
            <>
              стиля<span className="accent-dot">.</span>
            </>,
          ]}
          delay={0.25}
          animate={ready}
        />
        <div className="hero__row">
          <motion.p className="hero__lead" {...show(0.7)}>
            Классические и современные стрижки, уход за бородой и бритьё опасным лезвием. Место, где традиции
            встречаются с трендами.
          </motion.p>
          <motion.div className="hero__actions" {...show(0.85)}>
            <Magnetic>
              <Button onClick={() => onBook()}>Записаться онлайн</Button>
            </Magnetic>
            <Button variant="ghost" href="#services">
              Услуги и цены
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="hero__badge"
        initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
        animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={{ duration: 1.6, ease: EASE, delay: 0.9 }}
      >
        <Badge onClick={() => onBook()} />
      </motion.div>

      <motion.div className="hero__meta container" {...show(1.05)}>
        <div>
          <span>Адрес</span>
          <p>{ADDRESS}</p>
        </div>
        <div>
          <span>Часы работы</span>
          <p>{HOURS}</p>
        </div>
        <div>
          <span>Телефон</span>
          <a href={PHONE_HREF}>{PHONE}</a>
        </div>
        <div className="hero__scroll" aria-hidden>
          <i />
          <span>Листайте</span>
        </div>
      </motion.div>
    </section>
  )
}
