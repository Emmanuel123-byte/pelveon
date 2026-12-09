import Hero from './components/Hero'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  return (
    <div className="page" id="top">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  )
}

export default App
