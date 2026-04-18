import React from 'react'
import { Leaf } from 'lucide-react'
import Button from './Button'
const Header = () => {
  return (
    <div>
        <header className="header container flex justify-between w-screen px-20 py-5 bg-white/60 bg-op">
            <div className="logo flex items-center">
                <Leaf fill color='green' fillOpacity={0} size={30}/>
                <h1 className="img-text text-3xl font-semibold"> Restro</h1>
            </div>
            <div>
                <ul className='list-none flex justify-between gap-20 font-semibold'>
                    <li>Menu    
                    </li>
                    <li>MoreCore</li>
                    <li>Items</li>
                    <li>Test</li>
                    <li>About Us</li>
                </ul>
            </div>
            <div className="button">
                <Button label='Button 3'/>
            </div>
        </header>
       
    </div>
  )
}

export default Header