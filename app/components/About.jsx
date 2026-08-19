import Image from 'next/image'
import {assets, infoList, toolsData} from '@/assets/assets';
import {motion} from "motion/react"


const About = ({isDarkMode}) => {
  return (
    <motion.div 
    initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{duration:1}}
    className="w-full px-[12%] py-10 scroll-mt-20 " id="about">
        <motion.h4 
        initial={{opacity:0,y:-20}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.6,delay:0.3}}
        className="text-center mb-2 text-lg font-Ovo">Introduction</motion.h4>
        <motion.h2 
       initial={{opacity:0,y:-20}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.6,delay:0.3}}
        className="text-center text-5xl font-Outfit">About me</motion.h2>

        <motion.div 
        initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{duration:0.8}}
        className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
            <motion.div 
            initial={{opacity:0,scale:0.9}}
          whileInView={{opacity:1,scale:1}}
          transition={{duration:0.6}}
            className="w-64 sm:w-80 rounded-3xl max-w-none">
                <Image src={assets.user_image} alt="User" className="w-full rounded-3xl"/>
            </motion.div>
            <motion.div 
            initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{duration:0.6,delay:0.3}}
            className="flex-1">
                <p className="mb-10 max-w-2xl font-Ovo">
                    I am a passionate developer with experience in creating modern web applications. I enjoy solving complex problems and turning ideas into reality.
                </p>

                <motion.ul 
                initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{duration:0.8,delay:1}}
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-Ovo max-w-2xl">
                    {
                        infoList.map((item, index) => (
                        <motion.li 
                        whileInView={{scale:1.05}}
                        key={index} className="border-[0.5px] border-gray-300 rounded-xl p-6 hover:bg-lightHover transition-all duration-300 hover:-translate-y-1 hover:shadow-custom dark:border-white dark:hover:shadow-white dark:hover:bg-darkHover/50">
                               <Image src={isDarkMode ? item.iconDark :  item.icon} alt={item.title} className="w-6 mt-3" />
                               <h3 className="my-4 font-semibold dark:text-white">{item.title}</h3>
                               <p className="text-gray-600 text-sm dark:text-white/80">{item.description}</p>
                            </motion.li>
                        ))
                    }
                </motion.ul>

                <motion.h4 
                initial={{y:20,opacity:0}}
          whileInView={{y:0,opacity:1}}
          transition={{delay:1.3,duration:0.6}}
                className="my-6 text-gray-700 font-Ovo dark:text-white">Tools I use</motion.h4>

                <motion.ul 
                initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{delay:1.3,duration:0.6}}
                className="flex items-cenyer gap-3 sm:gap-5 flex-wrap">
                    {
                        toolsData.map((tool, index) => (
                            <motion.li 
                            whileHover={{scale:1.05}}
                            key={index} className="inline-block m-2 p-2 border-[0.5px] border-gray-300 rounded-lg dark-text-white hover:bg-lightHover transition-all duration-300 hover:-translate-y-1 hover:shadow-custom dark:">
                                <Image src={tool} alt="name" className="w-6 h-6 sm:w-7" />       
                            </motion.li>
                        ))
                    }
                </motion.ul>
            </motion.div>
        </motion.div>
    </motion.div>
  )
}

export default About