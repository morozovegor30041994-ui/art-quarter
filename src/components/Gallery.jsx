import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { IMG } from '../images'
import { lockScroll } from '../scroll'
import { EASE, Eyebrow, Reveal, SplitLines } from './ui'

const ITEMS = [
  { src: IMG.g1, alt: 'Бритьё опасным лезвием', cls: 'g1' },
  { src: IMG.g2, alt: 'Мужская стрижка', cls: 'g2' },
  { src: IMG.g3, alt: 'Инструменты мастера', cls: 'g3' },
  { src: IMG.g4, alt: 'Кресло барбера', cls: 'g4' },
  { src: IMG.g5, alt: 'Уход за бородой', cls: 'g5' },
]

function Tile({ item, i, onOpen }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <motion.button
      type="button"
      ref={ref}
      className={`gtile ${item.cls}`}
      onClick={() => onOpen(i)}
      data-cursor-label="Смотреть"
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1], delay: (i % 3) * 0.08 }}
    >
      <motion.img src={item.src} alt={item.alt} style={{ y }} loading="lazy" />
      <span className="gtile__cap">{item.alt}</span>
    </motion.button>
  )
}

function Lightbox({ index, setIndex, onClose }) {
  const next = useCallback(() => setIndex((i) => (i + 1) % ITEMS.length), [setIndex])
  const prev = useCallback(() => setIndex((i) => (i - 1 + ITEMS.length) % ITEMS.length), [setIndex])
  useEffect(() => {
    lockScroll(true)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [next, prev, onClose])

  return (
    <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.img
          key={index}
          src={ITEMS[index].src}
          alt={ITEMS[index].alt}
          className="lightbox__img"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: EASE }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.4}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) next()
            else if (info.offset.x > 60) prev()
          }}
          onClick={(e) => e.stopPropagation()}
        />
      </AnimatePresence>
      <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={prev} aria-label="Предыдущее фото">
          ←
        </button>
        <span>
          {String(index + 1).padStart(2, '0')} / {String(ITEMS.length).padStart(2, '0')}
        </span>
        <button type="button" onClick={next} aria-label="Следующее фото">
          →
        </button>
      </div>
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Закрыть">
        <span />
        <span />
      </button>
    </motion.div>
  )
}

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        <div className="section__head">
          <div>
            <Eyebrow>Атмосфера</Eyebrow>
            <SplitLines className="h2" lines={['Галерея', <em key="e">мастерской</em>]} />
          </div>
          <Reveal as="p" className="section__lead" delay={0.15}>
            Тёмный интерьер, профессиональный инструмент и спокойная работа мастеров. Загляните к нам заранее.
          </Reveal>
        </div>
        <div className="ggrid">
          {ITEMS.map((it, i) => (
            <Tile key={it.cls} item={it} i={i} onOpen={setOpen} />
          ))}
          <Reveal className="gtile gtile--logo g6">
            <img src={IMG.logo} alt="Логотип Арт Квартал" loading="lazy" />
          </Reveal>
        </div>
      </div>
      <AnimatePresence>{open !== null && <Lightbox index={open} setIndex={setOpen} onClose={close} />}</AnimatePresence>
    </section>
  )
}
