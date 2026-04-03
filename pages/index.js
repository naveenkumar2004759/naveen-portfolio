import React from 'react'
import Contact from '@/components/Contact'
import Head from 'next/head'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Lan from '@/components/Lan'
import Footer from '@/components/Footer'


function index() {
  return (
    <div>
      < Header />
        <Lan />
      <Hero />
    
      <Contact />
      <Footer />
    </div>
  )
}

export default index
