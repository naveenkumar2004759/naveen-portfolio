import React from 'react'
import Head from 'next/head'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skill from '@/components/Skill'
import Project from '@/components/Project'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import CustomCursor from '@/components/CustomCursor'
import StickySection from '@/components/StickySection'

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FFF0DE]">
      <Head>
        <title>Naveen&apos;s Portfolio</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>
      <CustomCursor />
      <Header />
      <ScrollToTop />

      {/* Flat shared container so every sticky panel can pin and stack smoothly */}
      <main className="relative w-full overflow-x-clip">
        {/* 1. Home */}
        <div id="home" aria-hidden="true" className="h-0 w-full" />
        <StickySection zIndex={10} isFirst className="min-h-screen bg-[#FFF0DE] flex flex-col justify-between">
          <Hero />
        </StickySection>

        {/* 2. About */}
        <div id="about" aria-hidden="true" className="h-0 w-full" />
        <StickySection zIndex={20} showHandle className="min-h-screen bg-[#FFF0DE] flex flex-col justify-center">
          <About />
        </StickySection>

        {/* 3. Skills */}
        <div id="skills" aria-hidden="true" className="h-0 w-full" />
        <StickySection zIndex={30} showHandle className="min-h-screen bg-[#FFF0DE] flex flex-col justify-center">
          <Skill />
        </StickySection>

        {/* 4. Projects (non-sticky wrapper so inner project cards stack 01 -> 07) */}
        <div id="projects" aria-hidden="true" className="h-0 w-full" />
        <div className="relative z-40 w-full overflow-x-clip rounded-t-[2rem] sm:rounded-t-[2.75rem] border-t border-[#E6D0B5] bg-[#FFF0DE] shadow-[0_-20px_60px_rgba(120,72,24,0.08)]">
          <div aria-hidden="true" className="pointer-events-none flex justify-center pt-3.5">
            <span className="h-1 w-12 rounded-full bg-[#DEC4A4]" />
          </div>
          <Project />
        </div>

        {/* 5. Education */}
        <div id="education" aria-hidden="true" className="h-0 w-full" />
        <StickySection zIndex={50} showHandle className="min-h-screen bg-[#FFF0DE] flex flex-col justify-center">
          <Education />
        </StickySection>

        {/* 6. Contact & Footer (final closing layer) */}
        <div id="contact" aria-hidden="true" className="h-0 w-full" />
        <div className="relative z-[60] w-full overflow-x-clip rounded-t-[2rem] sm:rounded-t-[2.75rem] border-t border-[#E6D0B5] bg-[#FFF0DE] shadow-[0_-20px_60px_rgba(120,72,24,0.08)]">
          <div aria-hidden="true" className="pointer-events-none flex justify-center pt-3.5">
            <span className="h-1 w-12 rounded-full bg-[#DEC4A4]" />
          </div>
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  )
}
