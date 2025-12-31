import React from 'react'
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className=' bg-black text-white py-8 '>
        <div className=' container mx-auto px-8 md:px-16 lg:px24'>
            <div className=' flex flex-col md:flex-row md:space-x-12 items-center mb-4'>
                <div className=' flex-1 mb-4 md:mb-0'>
                    <h3 className=' text-2xl font-bold mb-2 hover:hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 " '>Zafar</h3>
                    <p className=' text-gray-400'>I'm full Frontend developer based in the pakistan, specializing in web sites Development.</p>
                </div>
                <div className=' flex-1 w-full'>
                    <form className=' flex items-center justify-center '>
                        <input type="email" placeholder=' Your Email'
                        className=' w-full p-2 rounded-l-lg bg-gray-800 border border-gray-600
                        focus:outline-none focus:border-green-400'/>
                        <button type='submit' className=' px-4 py-2 bg-gradient-to-r from-green-400 to-blue-500
                        text-white rounded-r-lg ml-1 transform transition-transform  hover:scale-105'>subcribe </button>
                    </form>
                </div>
            </div>
            <div className=' border-t border-gray-600 pt-4 flex flex-col md:flex-row justify-between items-center mb-2'>
                <p className=' text-gray-400'>&copy; {new Date().getFullYear()}</p>
            </div>
            <div className=' flex space-x-4 my-4 md:my-0 ' >
                <a href="" className=' text-gray-400 hover:text-white'><FaFacebook/></a>
                <a href="" className=' text-gray-400 hover:text-white'><FaLinkedin/></a>
                <a href="" className=' text-gray-400 hover:text-white'><FaTwitter/></a>
                <a href="" className=' text-gray-400 hover:text-white'><FaGithub/></a>
            </div>
            <div className=' flex space-x-4  mt-2'>
                <a href="" className=' text-gray-400 hover:text-white'>Privacy</a>
                <a href="" className=' text-gray-400 hover:text-white'>Terms of Services</a>
            </div>
        </div>
    </footer>
  )
}

export default Footer
