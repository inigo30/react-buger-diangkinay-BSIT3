import React from 'react'
import Header from './frontend/Header'
import Footer from './frontend/Footer'
import Banner from './frontend/Banner'
import MenuSummary from './frontend/MenuSummary'
import Promos from './frontend/Promos'
import Menu from './frontend/Menu'
import Order from './frontend/Order'


const Home = () => {
  return (
    <div>
      <Header/>
      <Banner/>
      <MenuSummary/>
      <Promos/>
      <Menu/>
      <Order/>
      <Footer/>
    </div>
  )
}

export default Home
