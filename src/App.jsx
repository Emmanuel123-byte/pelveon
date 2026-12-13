import { useEffect, useState } from 'react'
import Contact from './components/Contact'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import OurWork from './components/OurWork'
import WhatWeDo from './components/WhatWeDo'
import Pricing from './pages/Pricing'
import './App.css'

function usePathname() {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const update = () => setPath(window.location.pathname)
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])

  return path
}

function App() {
  const path = usePathname()
  const isPricing = /^\/pricing\/?$/.test(path)

  useEffect(() => {
    document.title = isPricing
      ? 'Pricing — Pelveon'
      : 'Pelveon — Technology Studio'
  }, [isPricing])

  return (
    <div className="page" id="top">
      <Navbar />
      <main>
        {isPricing ? (
          <Pricing />
        ) : (
          <>
            <Hero />
            <WhatWeDo />
            <OurWork />
            <Faq />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App
