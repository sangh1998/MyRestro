import React from 'react'

const SocialMedia = ({ icon: Icon, link }) => {
  return (
    <a href={link} target='_blank' rel='noopener noreferrer'>
      <Icon size={62} className='bg-white text-green-700 rounded-full p-3' />
    </a>
  )
}

export default SocialMedia
