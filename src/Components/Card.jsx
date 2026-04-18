import React from 'react'
import {RadioTower} from 'lucide-react'
const Card = () => {
  return (
    <div>
        <div className="card">
            <div className="card-body rounded-3xl bg-gray-100/90 w-full p-5 items-center justify-center flex flex-col">
                <RadioTower size={63} className='my-7' />
                <div className="flex flex-col items-center text-center">
                    <h1 className='font-bold text-3xl'>free runner</h1>
                    <h3 className='text-green-700  font-semibold pb-5'>Lorem ipsum dolor</h3>
                    <p className='text-justify'>Lorem ipsum dolor  omnis fuga error nostrum rerum enim fugit.</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Card