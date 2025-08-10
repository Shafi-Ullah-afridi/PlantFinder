import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import AllSpecies from '../components/AllSpecies'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <AllSpecies />
      <Footer />
    </div>
  )
}

export default Home