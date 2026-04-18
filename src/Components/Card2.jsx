import React from 'react'
import Button from './Button'
import {Snowflake } from 'lucide-react'

const Card2 = ({ buttonLabel1, buttonLabel2 }) => {
    return (
        <div>
            <div className="card">
                <div className="card-body">
                    <img className='w-3/4 rounded-3xl' src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZvb2R8ZW58MHx8MHx8fDA%3D" alt="" />
                    <div className="card-content py-3 w-3/4">
                        <h1 className='text-2xl font-bold'>Hight Fasting Food</h1>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto incidunt ipsum nostrum.</p>
                        <div className="button flex gap-10 py-4">
                            <Button label={buttonLabel1} />
                            <Button label={buttonLabel2} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Card2