import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Services = () => {
  return (
    <div className="w-full px-[12%] py-10 scroll-mt-20" id="services">
        <h4 className="text-center mb-2 text-lg font-Ovo">What I offer</h4>
        <h2 className="text-center text-5xl font-Outfit">My Services</h2>

        <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">I offer a range of services to help you achieve your goals and bring your ideas to life.</p>

        <div className="grid grid-cols-auto gap-6 my-10">
                {
                    serviceData.map((service, index) => (
                        <div key={index} className="border-[0.5px] border-gray-300 rounded-lg p-6 hover:bg-lightHover py-12 transition-all duration-300 hover:-translate-y-1 hover:shadow-custom cursor-pointer">

                            <Image src={service.icon} alt={service.title} className="w-10" />

                            <h3 className="text-lg my-4 text-gray-700">{service.title}</h3> 
                            <p className="text-sm text-gray-600 leading-5">{service.description}</p>

                            <a href={service.link} className="flex items-center gap-2 text-sm mt-5">
                                Read more <Image src={assets.right_arrow} alt="Read more" className="w-4 h-4 inline-block ml-2" />
                            </a>
                        </div>
                    ))
                }
        </div>
    </div>
  )
}

export default Services