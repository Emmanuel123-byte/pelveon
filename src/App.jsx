import { useEffect, useState } from 'react'
import Contact from './components/Contact'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Hero from './components/Hero'
import StaticHeader from './components/StaticHeader'
import OurWork from './components/OurWork'
import WhatWeDo from './components/WhatWeDo'
import Pricing from './pages/Pricing'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import MyPlan from './pages/MyPlan'
import Labs from './pages/Labs'
import ContactPage from './pages/ContactPage'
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
  const isTerms = /^\/terms\/?$/.test(path)
  const isPrivacy = /^\/privacy\/?$/.test(path)
  const isMyPlan = /^\/my-plan\/?$/.test(path)
  const isContact = /^\/contact\/?$/.test(path)
  const isLabs = /^\/labs\/?$/.test(path)

  useEffect(() => {
    if (isPricing) {
      document.title = 'Pricing — Pelveon'
    } else if (isTerms) {
      document.title = 'Terms of Service — Pelveon'
    } else if (isPrivacy) {
      document.title = 'Privacy Policy — Pelveon'
    } else if (isMyPlan) {
      document.title = 'My Plan — Pelveon'
    } else if (isContact) {
      document.title = 'Contact — Pelveon'
    } else if (isLabs) {
      document.title = 'Pelveon Labs — Pelveon'
    } else {
      document.title = 'Pelveon — Technology Studio'
    }
  }, [isPricing, isTerms, isPrivacy, isMyPlan, isContact, isLabs])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [path])

  if (isContact) {
    return <ContactPage />
  }

  return (
    <div className="page" id="top">
      <StaticHeader />
      <main>
        {isPricing ? (
          <Pricing />
        ) : isTerms ? (
          <Terms />
        ) : isPrivacy ? (
          <Privacy />
        ) : isMyPlan ? (
          <MyPlan />
        ) : isLabs ? (
          <Labs />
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
