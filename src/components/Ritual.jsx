import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { RITUAL } from '../data'
import { IMG } from '../images'
import { Eyebrow, Reveal, SplitLines } from './ui'

function Card({ step, i, total, progress }) {
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - i) * 0.04])
  const imgRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'start start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.35, 1])
  return (
    <div className="ritual__wrap">
      <motion.article className="rcard" style={{ scale, top: `calc(${i} * var(--stack-gap))` }}>
        <div className="rcard__copy">
          <span className="rcard__n">{step.n}</span>
          <div>
            <h3 className="h3">{step.title}</h3>
            <p>{step.text}</p>
          </div>
          <span className="rcard__count">
            {step.n} / 0{total}
          </span>
        </div>
        <div className="rcard__media" ref={imgRef}>
          <motion.img src={IMG[step.image]} alt={step.title} style={{ scale: imgScale }} loading="lazy" />
        </div>
      </motion.article>
    </div>
  )
}

export default function Ritual() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="ritual" className="ritual section">
      <div className="container">
        <div className="section__head">
          <div>
            <Eyebrow>Как проходит визит</Eyebrow>
            <SplitLines className="h2" lines={['Ритуал', <em key="e">в четыре шага</em>]} />
          </div>
          <Reveal as="p" className="section__lead" delay={0.15}>
            Каждый визит — это неторопливый ритуал, где важна каждая деталь: от первого вопроса до финальной укладки.
          </Reveal>
        </div>
        <div className="ritual__stack" ref={ref}>
          {RITUAL.map((s, i) => (
            <Card key={s.n} step={s} i={i} total={RITUAL.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  )
}
