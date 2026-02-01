import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyChooseUs from './components/WhyChooseUs'
import PopularDestinations from './components/PopularDestinations'
import SmartFeatures from './components/SmartFeatures'
import SocialProof from './components/SocialProof'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <WhyChooseUs />
      <PopularDestinations />
      <SmartFeatures />
      <SocialProof />
      <Footer />
    </div>
  )
}

export default App
