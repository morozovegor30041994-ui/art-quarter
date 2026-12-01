import { motion } from 'framer-motion'
import { IMG } from '../images'
import { NAV, PHONE, PHONE_HREF, SOCIALS } from '../data'
import { scrollToId } from '../scroll'
import { EASE } from './ui'

const WORD = 'АРТ КВАРТАЛ'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <img src={IMG.logo} alt="Арт Квартал" className="footer__logo" loading="lazy" />
          <nav className="footer__nav">
            {NAV.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="ulink"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(href)
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="footer__contact">
            <a href={PHONE_HREF} className="ulink">
              {PHONE}
            </a>
            <div>
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="ulink">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <motion.div
          className="footer__word"
          aria-label={WORD}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {WORD.split('').map((ch, i) => (
            <span className="footer__ch" key={i}>
              <motion.span
                variants={{
                  hidden: { y: '100%' },
                  show: { y: '0%', transition: { duration: 1.1, ease: EASE, delay: i * 0.04 } },
                }}
              >
                {ch === ' ' ? '\u00a0' : ch}
              </motion.span>
            </span>
          ))}
        </motion.div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Барбершоп «Арт Квартал», Коломна</span>
          <button type="button" className="ulink" onClick={() => scrollToId('#top')}>
            Наверх ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
