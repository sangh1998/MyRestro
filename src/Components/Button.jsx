import React from 'react'

const Button = ({ bgColor, label }) => {
  return (
    <div>
        <button className={`rounded-4xl px-10 border-2 py-1 ${bgColor}`}>{label}</button>
    </div>
  )
}

export default Button