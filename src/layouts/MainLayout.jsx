import { Suspense, useEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SkyBackground from '../components/SkyBackground'
import ScrollToTop from '../components/ScrollToTop'
import PageLoader from '../components/PageLoader'
import { BackToTop, ScrollProgress } from '../components/ScrollUI'
import { applyPageMeta } from '../utils/pageMeta'

export default function MainLayout() {
  const location = useLocation()
  const outlet = useOutlet()

  // Update page title, meta description, canonical, OG tags and JSON-LD per route
  useEffect(() => {
    applyPageMeta(location.pathname)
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
      <main id="main" tabIndex={-1} key={location.pathname} className="wk-page-in flex-1 outline-none">
        <Suspense fallback={<PageLoader />}>{outlet}</Suspense>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
