import React from 'react'
import aboutImg from '../assets/zafar.png'

const About = () => {
  return (
    <div className=' bg-black text-white py-10 md:20 ' id='About'>
       <div className=' container mx-auto px-8 md:px-16 lg:px-24 '>
            <h1 className=' text-4xl font-bold text-center mb-12 hover:hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>About Me</h1>
            <div className=' flex flex-col md:flex-row items-center md:space-x-12 '>
                <img src={aboutImg} alt="" 
                className=' w-72 h-80 rounded object-cover mb-8  md:mb-0 border border-blue-500 bg-blue-400 shadow-lg'/>
                    <div className=' flex-1'>
                        <p className=' text-lg mb-8'>
                            I am a passionate Full-frontend developer with a focus on building
                            modern and responsive websities ,  and Ul/UX designer With a strong
                            foundation in both frontend and backend technologies, I strive to
                            create seamless and effficient user experiences.
                        </p>
                        <div className=' space-y-4 '>
                            <div className='flex items-center space-x-8 md:space-x-0'>
                                <label htmlFor="htmlandcss" className=' w-2/12 '>HTML & CSS</label>
                                <div className=' grow bg-gray-800 rounded h-1.5'>
                                    <div className=' bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full
                                      transform transition-transform duration-300 hover:scale-105 w-10/12'>
                                    </div>
                                </div>
                            </div>
                            <div className='flex items-center space-x-8 md:space-x-0'>
                                <label htmlFor="htmlandcss" className=' w-2/12'>TAILWIND</label>
                                <div className=' grow bg-gray-800 rounded h-1.5'>
                                    <div className=' bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full
                                      transform transition-transform duration-300 hover:scale-105 w-9/12'>
                                    </div>
                                </div>
                            </div>
                            <div className='flex items-center space-x-8 md:space-x-0'>
                                <label htmlFor="htmlandcss" className=' w-2/12'>REACT JS</label>
                                <div className=' grow bg-gray-800 rounded h-1.5'>
                                    <div className=' bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full
                                      transform transition-transform duration-300 hover:scale-105 w-8/12'>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className=' mt-12 flex justify-between text-center'>
                          <div>
                            <h3 className=' 2xl: font-bold text-transparent bg-clip-text bg-gradient-to-t from-green-400 to-blue-500'>2+</h3>
                            <p>Year Experience</p>
                          </div>
                          <div>
                            <h3 className=' 2xl: font-bold text-transparent bg-clip-text bg-gradient-to-t from-green-400 to-blue-500'>40+</h3>
                            <p>Project Completed</p>
                          </div>
                          <div>
                            <h3 className=' 2xl: font-bold text-transparent bg-clip-text bg-gradient-to-t from-green-400 to-blue-500'>10+</h3>
                            <p>Happy Cilents</p>
                          </div>

                        </div>

                   </div>
            </div>
       </div>
    </div>
  )
}

export default About
