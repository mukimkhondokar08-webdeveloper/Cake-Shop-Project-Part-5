import React from 'react'
import Navbar from '../Components/Navbar'
import Banner from '../Components/Banner'
import BestSeller from '../Components/BestSeller'
import OurBlogs from '../Components/OurBlogs'
import Footer from '../Components/Footer'
import OurServices from '../Components/OurServices'
import OurStory from '../Components/OurStory'
import HotDeals from '../Components/HotDeals'


const Home = () => {
  return (
    <>
    <Navbar />

    <Banner />

    <OurServices/>

    <BestSeller/>

    <OurStory/>

    <HotDeals/>

    <OurBlogs/>

    <Footer/>
    </>
  )
}

export default Home