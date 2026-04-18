import React from 'react'
import Header from './Components/Header'
import LeftContent from './Components/LeftContent'
import Page2 from './Components/Page2'
import Page3 from './Components/Page3'
import Page4 from './Components/Page4'

const App = () => {
  return (
    <>
    <div className='w-full h-screen bg-cover bg-no-repeat bg-right bg-[linear-gradient(to_bottom,rgba(0,0,0,0.0),rgba(0,0,0,0.1)),url("./src/assets/bgimg.png")] overflow-x-hidden'>
        <Header/>
        <LeftContent/>
    </div>
    <Page2/>
    <Page3/>
    <Page4/>
    </>
  )
}

export default App