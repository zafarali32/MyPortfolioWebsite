import React from 'react'
import heroImg from '../assets/zafar.png'

const Hero = () => {
  return (
    <div className=' bg-black text-white text-center py-16 '>
        <img src={heroImg} alt="" className=' w-48 h-48 mx-auto mb-8 rounded-full object-cover
          transform transition-transform hover:scale-105 border border-white-800 shadow-lg p-1 bg-blue-300' />
        <h1 className=' text-4xl font-bold'>I'm {" "}
            <span className=' text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Zafar Ali </span>
            ,Front-End Developer
        </h1>
        <p className='mt-4 text-lg text-gray-300 '>
            I specialize in building modern and responsive web application.
        </p>
        <div className=' space-x-4 mt-8 '>
            <button className='bg-gradient-to-r from-green-400 to-blue-500 text-white md:inline transform transition-transform duration-300
                    hover:scale-105 px-6 py-2 rounded-full'>Contact With Me</button>
            <button className='bg-gradient-to-r from-red-400 to-yellow-500 text-white md:inline transform transition-transform duration-300
                    hover:scale-105 px-6 py-2 rounded-full'>Resume</button>
        </div>
    </div>
  )
}

export default Hero
