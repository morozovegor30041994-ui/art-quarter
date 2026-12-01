import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { IMG } from '../images'
import { ADDRESS, HOURS, NAV, PHONE, PHONE_HREF, SOCIALS } from '../data'
import { lockScroll, scrollToId } from '../scroll'
import { Button, EASE, Magnetic } from './ui'

export default function Header({ ready, onBook }) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 40)
    setHidden(v > prev && v > 500)
  })

  useEffect(() => {
    if (!menu) return
    lockScroll(true)
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  const go = (e, href) => {
    e.preventDefault()
    const wasOpen = menu
    setMenu(false)
    setTimeout(() => scrollToId(href), wasOpen ? 450 : 0)
  }

  return (
    <>
      <motion.header
        className={`header ${scrolled ? 'is-scrolled' : ''} ${menu ? 'is-menu' : ''}`}
        initial={{ y: -120 }}
        animate={{ y: ready && (!hidden || menu) ? 0 : -120 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div className="header__inner container">
          <a href="#top" className="header__logo" onClick={(e) => go(e, '#top')} aria-label="Арт Квартал — наверх">
            <img src={IMG.logo} alt="" />
            <span>
              Арт
              <br />
              Квартал
            </span>
          </a>
          <nav className="header__nav" aria-label="Основная навигация">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="navlink" onClick={(e) => go(e, href)}>
                <span data-text={label}>{label}</span>
              </a>
            ))}
          </nav>
          <div className="header__right">
            <a href={PHONE_HREF} className="header__phone">
              {PHONE}
            </a>
            <Magnetic className="header__cta">
              <Button small onClick={() => onBook()}>
                Записаться
              </Button>
            </Magnetic>
            <button
              type="button"
              className={`burger ${menu ? 'is-open' : ''}`}
              onClick={() => setMenu((m) => !m)}
              aria-label={menu ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={menu}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="mmenu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="mmenu__nav container">
              {NAV.map(([href, label], i) => (
                <span className="line" key={href}>
                  <motion.a
                    href={href}
                    onClick={(e) => go(e, href)}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.06 }}
                  >
                    <small>0{i + 1}</small>
                    {label}
                  </motion.a>
                </span>
              ))}
            </nav>
            <motion.div
              className="mmenu__foot container"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              <div>
                <a href={PHONE_HREF} className="mmenu__phone">
                  {PHONE}
                </a>
                <p>{ADDRESS}</p>
                <p>{HOURS}</p>
              </div>
              <div className="mmenu__socials">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
              <Button
                onClick={() => {
                  setMenu(false)
                  onBook()
                }}
              >
                Записаться
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
