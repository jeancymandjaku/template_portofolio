import React from 'react'
import { assets} from '@/assets/assets'
import Image from 'next/image'

const Footer = ({isDarkMode}) => {
  return (
    <div className='mt-20'>
        <div className='text-center'>
            <Image src={isDarkMode ? assets.logo_dark : assets.logo} alt="logo" className="w-36 mx-auto"/>

            <div className='w-max flex items-center gap-2 mx-auto'>
                <Image src={isDarkMode ? assets.mail_icon_dark : assets.mail_icon} alt="icon" className="w-6"/>
                dev@gmail.com
            </div>
        </div>

        <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-6 py-2'>
            <p>@2026,all rights reserved.</p>
            <ul className='flex items-center gap-10 justify-center mt-2 sm:mt-0'>
                <li><a target="_blank" href="#">Github</a></li>
                <li><a target="_blank" href="#">LinkedIn</a></li>
                <li><a target="_blank" href="#">Twitter</a></li>
            </ul>
        </div>

    </div>
  )
}

export default Footer