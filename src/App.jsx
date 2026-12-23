import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Pillars from './components/Pillars.jsx'
import TrustStrip from './components/TrustStrip.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <TrustStrip />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
