import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
    <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4">
        <div>
            <Image src={assets.profile_img} alt="Header Background" className="w-32 rounded-full px-8" />
        </div>

         <h3 className="flex gap-2 items-end text-xl md:text-2xl mb-3 font-Ovo">I'am William Mark <Image src={assets.hand_icon} alt="Arrow Icon" className="w-6"/></h3>

         <h1 className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo">Frontend Developer based in London</h1>

         <p className="max-w-2xl mx-auto font-Ovo">I create beautiful, responsive websites that provide an excellent user experience.</p>

         <div className="flex flex-col sm:flex-row items-center gap-5 mt-4">
            <a href="#contact" className="px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2 hover:bg-black-600 transition duration-300">Contact Me <Image src={assets.right_arrow_white} alt="Contact Icon" className="rounded-full w-4" /></a>

            <a href="/sample-resume.pdf" download className="px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2"> My Resume
            <Image src={assets.download_icon} alt="Contact Icon" className="w-4" /></a>
         </div>
    </div>
  )
}

export default Header