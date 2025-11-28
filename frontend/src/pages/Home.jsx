import React from 'react'
import Header from '../components/Header'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'

const Home = () => {
  return (
    <div className='relative'>
      {/* Floating decoration elements */}
      <div className='fixed top-20 left-10 w-20 h-20 bg-accent/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>
      <div className='fixed bottom-40 right-20 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse pointer-events-none' style={{animationDelay: '1s'}}></div>
      
      <Header />
      <div className='my-12'>
        <SpecialityMenu />
      </div>
      <div className='my-12'>
        <TopDoctors />
      </div>
      <div className='my-12'>
        <Banner />
      </div>
    </div>
  )
}

export default Home