import React from 'react'
import Navbar from '../components/Navbar'
import Footers from '../components/Footers'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
    <Navbar/>
    <Outlet />
    <Footers />
    
    </>
  )
}

export default Layout