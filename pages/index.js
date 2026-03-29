import React from 'react'
import Contact from '@/components/Contact'
import Head from 'next/head'
import Header from '@/components/Header'
import Hero from '@/components/Hero'


function index() {
  return (
    <div>
      < Header />
      <Hero />
      
      <Contact />
    </div>
  )
}

export default index
