import React from 'react'
import Menu from '../components/Menu_upper'
import Menu_lower from '../components/Menu_lower'
import Banner from '../components/Banner'
import Home_about from '../components/home_about'
import Home_blank from '../components/Home_blank'


const Home = () => {
  return (
    <div>
        <Banner/>
        <Home_blank/>
         <Home_about/>
    </div>
  )
}

export default Home