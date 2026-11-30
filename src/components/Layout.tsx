import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Ambient from './Ambient'
import Navbar from './Navbar'
import Footer from './Footer'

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
        <Outlet context={{ onExit }} />
      </main>
      <Footer onExit={onExit} />
    </div>
  )
}
