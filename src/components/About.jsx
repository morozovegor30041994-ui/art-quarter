import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { IMG } from '../images'
import { Eyebrow, Reveal } from './ui'

const STATEMENT =
  'Мы создаём не просто стрижку — мы создаём образ. Точность линий, честный сервис и атмосфера, в которой хочется задержаться.'

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <span className="word">
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </span>
  )
}

function Counter({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      {prefix}
      {v}
      {suffix}
    </span>
  )
}

const STATS = [
  { to: 12, label: 'услуг для мужчин и детей' },
  { to: 7, label: 'дней в неделю без выходных' },
  { to: 10, suffix: ' ч', label: 'работаем каждый день: 10:00–20:00' },
  { to: 200, prefix: '−', suffix: ' ₽', label: 'скидка на первое посещение' },
]

export default function About() {
  const textRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: textRef, offset: ['start 85%', 'end 45%'] })
  const words = STATEMENT.split(' ')

  const colRef = useRef(null)
  const { scrollYProgress: p2 } = useScroll({ target: colRef, offset: ['start end', 'end start'] })
  const yA = useTransform(p2, [0, 1], ['8%', '-8%'])
  const yB = useTransform(p2, [0, 1], ['30%', '-30%'])
  const imgScale = useTransform(p2, [0, 1], [1.2, 1])

  return (
    <section id="about" className="about section">
      <div className="container">
        <Eyebrow>О барбершопе</Eyebrow>
        <p className="about__statement" ref={textRef}>
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>

        <div className="about__grid">
          <div className="about__media" ref={colRef}>
            <motion.div className="about__img about__img--a" style={{ y: yA }}>
              <motion.img src={IMG.about} alt="Бритьё опасным лезвием" style={{ scale: imgScale }} loading="lazy" />
            </motion.div>
            <motion.div className="about__img about__img--b" style={{ y: yB }}>
              <img src={IMG.aboutB} alt="Мастер за работой" loading="lazy" />
            </motion.div>
            <span className="about__tag">Est. Коломна</span>
          </div>

          <div className="about__copy">
            <Reveal as="h3" className="h3">
              Территория искусства <em>и брутальности</em>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                «Арт Квартал» — мужской барбершоп на улице Гагарина. Мы предлагаем полный спектр услуг по стрижке и уходу
                за кожей лица и головы, чтобы вы выглядели стильно и ухоженно каждый день.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Классические техники, современные формы и бритьё опасным лезвием — для взрослых гостей, для детей и
                для тех, кто приходит вместе: отец и сын.
              </p>
            </Reveal>
            <div className="stats">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={0.1 * i} className="stat">
                  <strong>
                    <Counter to={s.to} prefix={s.prefix} suffix={s.suffix} />
                  </strong>
                  <span>{s.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
