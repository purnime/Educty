import React from 'react'
import Navbar from '../components/navbar/navbar'
import Hero from '../components/Hero/Hero'
import Title from '../components/Title/Title'
import Programs from '../components/Programs/Programs'
import About from '../components/About/About'
import Campus from '../components/Campus/Campus'
import Testimonials from '../components/Testimonials/Testimonials'
import Contactus from '../components/Contact Us/Contact'
import Footer from '../components/Footer/Footer'

function HomePage() {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Title/>
        <Programs/>
        <About/>
        <Campus/>
        <Testimonials/>
        <Contactus/>
        <Footer/>
      
    </div>
  )
}

export default HomePage
