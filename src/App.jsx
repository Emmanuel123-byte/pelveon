import Contact from './components/Contact'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import OurWork from './components/OurWork'
import WhatWeDo from './components/WhatWeDo'
import './App.css'

function App() {
  return (
    <div className="page" id="top">
      <Navbar />
      <main>
        <Hero />
        <WhatWeDo />
        <OurWork />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
