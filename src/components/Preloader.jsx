import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { IMG } from '../images'
import { EASE } from './ui'

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const dur = 1700
    let id
    let t2
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) id = requestAnimationFrame(tick)
      else t2 = setTimeout(onDone, 250)
    }
    id = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(id)
      clearTimeout(t2)
    }
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src={IMG.logo}
        alt="Арт Квартал"
        className="preloader__logo"
        initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -40 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <div className="preloader__bottom">
        <span className="preloader__label">Барбершоп · Коломна</span>
        <span className="preloader__count">{String(n).padStart(3, '0')}</span>
      </div>
      <div className="preloader__bar">
        <span style={{ transform: `scaleX(${n / 100})` }} />
      </div>
    </motion.div>
  )
}
