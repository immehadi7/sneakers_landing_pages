import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedGrid from './components/FeaturedGrid'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="w-full min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <FeaturedGrid />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
