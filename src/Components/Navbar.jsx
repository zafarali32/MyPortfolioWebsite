import React ,{useState} from 'react'
import { CgMenuRight } from "react-icons/cg";
import { ImCross } from "react-icons/im";

const Navbar = () => {
  const [mobMenu, setMobMenu] = useState(false)

  const toggleMenu = ()=>{
    mobMenu? setMobMenu(false) : setMobMenu(true)
  }
  return (
    <nav className=' bg-black text-white px-8 md:px-16 lg:px-24 relative'>
        <div className=' container py-2 flex justify-center   md:justify-between items-center'>
            <div className=' text-2xl font-bold mr-10 md:inline text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Zafar</div>
                <div className='space-x-6 hidden md:block' >
                    <a href="http:#Home"     className=' hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 '>Home</a>
                    <a href="http:#About"    className=' hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>About me</a>
                    <a href="http:#Services" className=' hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Services</a>
                    <a href="http:#Projects" className=' hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Projects</a>
                </div>
                <button className=' ml-4 bg-gradient-to-r from-green-400 to-blue-500 text-white md:inline transform transition-transform duration-300
                    hover:scale-105 px-3 py-1 rounded-full' id='Contacts'>Contact me
                </button>
                <div className=' ml-4 block md:hidden cursor-pointer'>
                  <CgMenuRight onClick={toggleMenu}/>
                </div>
        </div>
              <div className={`${mobMenu? 'block' : 'hidden'} flex flex-col bg-gray-100 text-black p-6 gap-4 w-full items-center text-lg font-semibold md:hidden`} >
                    <a onClick={()=>setMobMenu(false)} href="http:#Home"     className=' hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Home</a>
                    <a onClick={()=>setMobMenu(false)} href="http:#About"    className=' hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>About me</a>
                    <a onClick={()=>setMobMenu(false)} href="http:#Services" className=' hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Services</a>
                    <a onClick={()=>setMobMenu(false)} href="http:#Projects" className=' hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 pb-2'>Projects</a>
                </div>
    </nav>
  )
}

export default Navbar
