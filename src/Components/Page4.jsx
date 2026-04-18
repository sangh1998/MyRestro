import React from 'react'
import LeftPage4 from './LeftPage4'
import RightPage4 from './RightPage4'
import Footer from './Footer'

const Page4 = () => {
  return (
    <>
    <div className='px-20 bg-gray-100/90 h-screen flex gap-20 py-20'>
        <LeftPage4/>
        <RightPage4/>
    </div>
    <div>
        <Footer/>
    </div>
    </>
  )
}

export default Page4