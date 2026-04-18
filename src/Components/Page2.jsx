import React from 'react'
import SocialMedia from './SocialMedia'
import { FacebookLogoIcon, WhatsappLogoIcon, InstagramLogoIcon, EnvelopeSimpleIcon } from '@phosphor-icons/react'
import Card from './Card'
const Page2 = () => {
    return (
        <div className=' bg-white relative px-20 py-25' >
            <div className="social flex absolute gap-8  top-0 left-1/2 -translate-1/2">
                <SocialMedia icon={FacebookLogoIcon} link='https://facebook.com' />
                <SocialMedia icon={WhatsappLogoIcon} link='https://whatsapp.com' />
                <SocialMedia icon={InstagramLogoIcon} link='https://instagram.com' />
                <SocialMedia icon={EnvelopeSimpleIcon} link='mailto:your-email@example.com' />
            </div>
            <div className=" grid grid-cols-4 gap-8 mx-auto w-full">
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>

            </div>
        </div>
    )
}

export default Page2