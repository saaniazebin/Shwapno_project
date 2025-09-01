import React from 'react'
import Menu from './Menu_upper'
import Menu_lower from './Menu_lower'
import { Outlet } from 'react-router-dom'

const RootLayout = () => {
  return (
    <div>
        <Menu/>
        <Menu_lower/>
        <Outlet/>
    </div>
  )
}

export default RootLayout