import Image from 'next/image'
import {assets, infoList, toolsData} from '@/assets/assets';

const About = () => {
  return (
    <div className="w-full px-[12%] py-10 scroll-mt-20" id="about">
        <h4 className="text-center mb-2 text-lg font-Ovo">Introduction</h4>
        <h2 className="text-center text-5xl font-Outfit">About me</h2>

        <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
            <div className="w-64 sm:w-80 rounded-3xl max-w-none">
                <Image src={assets.user_image} alt="User" className="w-full rounded-3xl"/>
            </div>
            <div className="flex-1">
                <p className="mb-10 max-w-2xl font-Ovo">
                    I am a passionate developer with experience in creating modern web applications. I enjoy solving complex problems and turning ideas into reality.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-Ovo max-w-2xl">
                    {
                        infoList.map((item, index) => (
                        <li key={index} className="border-[0.5px] border-gray-300 rounded-xl p-6 hover:bg-lightHover transition-all duration-300 hover:-translate-y-1 hover:shadow-custom">
                               <Image src={item.icon} alt={item.title} className="w-6 mt-3" />
                               <h3 className="my-4 font-semibold">{item.title}</h3>
                               <p className="text-gray-600 text-sm">{item.description}</p>
                            </li>
                        ))
                    }
                </ul>

                <h4 className="my-6 text-gray-700 font-Ovo">Tools I use</h4>

                <ul className="flex items-cenyer gap-3 sm:gap-5 flex-wrap">
                    {
                        toolsData.map((tool, index) => (
                            <li key={index} className="inline-block m-2 p-2 border-[0.5px] border-gray-300 rounded-lg hover:bg-lightHover transition-all duration-300 hover:-translate-y-1 hover:shadow-custom">
                                <Image src={tool} alt={tool.name} className="w-6 h-6 sm:w-7" />       
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    </div>
  )
}

export default About