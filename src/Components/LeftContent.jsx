import React from 'react'
import Button from './Button'

const LeftContent = () => {
    return (
        <div>
            <div className="leftContent  justify-left w-2/4 px-20 py-20">
                <h3 className='text-green-800 font-bold'>Restro Best Food</h3>
                <h1 className='text-7xl font-extrabold py-8'>Best Catering Website</h1>
                <p className='w-3/4 pb-5'>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                     Est consequatur laboriosam, voluptatum voluptates atque voluptate quis id laborum voluptatem fugiat. 
                     Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo, accusamus.
                     </p>
                    
                     <div className='flex gap-20'>
                        <Button bgColor='bg-green-800 text-white' label='button 1'/>
                        <Button bgColor='bg-white/90' label='button 2'/>
                     </div>
            </div>
        </div>
    )
}

export default LeftContent