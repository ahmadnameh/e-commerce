import React from 'react'
import Head from './Head'
import Navbar from './Navbar'
import Search from './Search'

const Header = () => {
  return (
    <div className='mainHeader'>
      <Head />
      <Search/>
      <Navbar />
    </div>
  )
}

export default Header
