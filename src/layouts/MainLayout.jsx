import { Suspense, useEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SkyBackground from '../components/SkyBackground'
import ScrollToTop from '../components/ScrollToTop'
import PageLoader from '../components/PageLoader'
import { BackToTop, ScrollProgress } from '../components/ScrollUI'
import { getPageMeta } from '../utils/pageMeta'

export default function MainLayout() {
  const location = useLocation()
  const outlet = useOutlet()

  // Page-wise browser tab title and meta description
  useEffect(() => {
    const { title, description } = getPageMeta(location.pathname)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [location.pathname])

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <a href="#main" className="sr-only z-[70] rounded-2xl bg-ink px-5 py-3 font-display text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <ScrollProgress />
      <ScrollToTop />
      <SkyBackground />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main"
          tabIndex={-1}
          key={location.pathname}
          className="flex-1 outline-none"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<PageLoader />}>{outlet}</Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <BackToTop />
    </div>
  )
}
