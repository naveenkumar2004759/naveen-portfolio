import React from 'react'
import Contact from '@/components/Contact'
import Head from 'next/head'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Lan from '@/components/Lan'
import Footer from '@/components/Footer'
import Education from '@/components/Education'
import About from '@/components/About'
import Project from '@/components/Project'
import Skill from '@/components/Skill'
import ScrollToTop from '@/components/ScrollToTop'
import CustomCursor from '@/components/CustomCursor'

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Head>
        <title>Naveen's Portfolio</title>
      </Head>
      <CustomCursor />
      <Header />
      <ScrollToTop />
      <Hero />
      <Lan />
      <About />
      <Skill />
      <Project />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}
