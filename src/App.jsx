import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { initScroll, lockScroll } from './scroll'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Ritual from './components/Ritual'
import Gallery from './components/Gallery'
import Offers from './components/Offers'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState({ open: false, service: '' })
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  useEffect(() => initScroll(), [])

  useEffect(() => {
    if (!loading) return
    lockScroll(true)
    return () => lockScroll(false)
  }, [loading])

  const openBooking = useCallback((service = '') => setBooking({ open: true, service }), [])
  const closeBooking = useCallback(() => setBooking((b) => ({ ...b, open: false })), [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader key="pre" onDone={() => setLoading(false)} />}</AnimatePresence>
      <Cursor />
      <div className="grain" aria-hidden />
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
      <Header ready={!loading} onBook={openBooking} />
      <main>
        <Hero ready={!loading} onBook={openBooking} />
        <Marquee />
        <About />
        <Services onBook={openBooking} />
        <Ritual />
        <Gallery />
        <Offers onBook={openBooking} />
        <Contacts onBook={openBooking} />
      </main>
      <Footer />
      <AnimatePresence>
        {booking.open && <BookingModal key="booking" initialService={booking.service} onClose={closeBooking} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
