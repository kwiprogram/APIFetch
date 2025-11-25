import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>
        <header className='w-full bg-white p-5 shadow-lg py-5 flex justify-between items-center px-10'>
            <div className="header w-[50px] h-[50px] rounded-[50%] ">
                <Link to={'/'}><img src="https://images.seeklogo.com/logo-png/29/1/fc-barcelona-logo-png_seeklogo-292161.png" alt="" /></Link>
            </div>
            <nav>
                <ul className='flex items-center gap-5'>
                    <li>
                        <Link to={'/'} className='text-[20px] text-blue-500 hover:text-blue-700 cursor-pointer'>Home</Link>
                    </li>
                    <li>
                        <Link to={'/about'} className='text-[20px] text-blue-500 hover:text-blue-700 cursor-pointer'>About</Link>
                    </li>
                    <li>
                        <Link to={'/messi'} className='text-[20px] text-blue-500 hover:text-blue-700 cursor-pointer'>Messi</Link>
                    </li>
                </ul>
            </nav>
        </header>
    </>
  )
}

export default Header