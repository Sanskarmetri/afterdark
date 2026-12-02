import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Ambient from './Ambient'
import Navbar from './Navbar'
import Footer from './Footer'
import TimeCockpit from './TimeCockpit'

export default function Layout({ onExit }: { onExit: () => void }) {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="relative min-h-screen">
      <Ambient />
      <Navbar />
      <main className="pt-[74px]">
        <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-neon" /></div>}>
          <Outlet context={{ onExit }} />
        </Suspense>
      </main>
      <Footer onExit={onExit} />
      <TimeCockpit />
    </div>
  )
}
