import React from 'react'
import Contact from '@/components/Contact'
import Head from 'next/head'
import Header from '@/components/Header'

function index() {
  return (
    <div>
      < Header />
        <Contact />
    </div>
  )
}

export default index