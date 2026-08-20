import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import { motion } from "motion/react";

const Services = ({ isDarkMode }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full px-[12%] py-10 scroll-mt-20" id="services">
            <motion.h4
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-center mb-2 text-lg font-Ovo">What I offer</motion.h4>
            <motion.h2
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-center text-5xl font-Outfit">My Services</motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">I offer a range of services to help you achieve your goals and bring your ideas to life.</motion.p>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="grid grid-cols-auto gap-6 my-10">
                {
                    serviceData.map((service, index) => (
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            key={index} className="border border-gray-300 rounded-lg px-6 py-5 hover:bg-lightHover  transition-all duration-300 hover:-translate-y-1 hover:shadow-custom cursor-pointer dark:hover:bg-darkHover dark:hover:shadow-white">

                            <Image src={service.icon} alt={service.title} className="w-10" />

                            <h3 className="text-lg my-4 text-gray-700 dark:text-white">{service.title}</h3>
                            <p className="text-sm text-gray-600 leading-5 dark:text-white/80">{service.description}</p>

                            <a href={service.link} className="w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] rounded-full py-3 px-10 mx-auto my-20 hover:bg-lightHover duration-500 dark:text-white dark:border-white dark:hover:bg-darkHover">
                                Read more <Image src={isDarkMode ? assets.right_arrow_bold_dark : assets.right_arrow_bold} alt="Read more" className="w-4 h-4 inline-block ml-2" />
                            </a>
                        </motion.div>
                    ))
                }
            </motion.div>
        </motion.div>
    )
}

export default Services