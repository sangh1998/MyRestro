import React from 'react'
import Card2 from './Card2'
import { Snowflake, LoaderPinwheel, AlarmClock } from 'lucide-react'

const Page3 = () => {
  return (
    <div className='h-screen bg-white relative px-20'>
        <h1 className='text-center text-5xl font-bold'>Daily Feedback</h1>
        <div className='py-20 grid grid-cols-3'>
            <Card2 buttonLabel1="Order 1" buttonLabel2={<Snowflake />}/>
            <Card2 buttonLabel1="Order 2" buttonLabel2={<LoaderPinwheel />}/>
            <Card2 buttonLabel1="Order 3" buttonLabel2={<AlarmClock /> }/>
        </div>
    </div>
  )
}

export default Page3