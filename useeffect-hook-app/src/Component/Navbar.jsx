import React from 'react'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  return (
    <nav className='flex bg-gray-600 h-[10vh]'>
        <ul className='flex gap-10 text-2xl font-bold justify-center items-center w-[100%] text-white'>
           <li><Link to='/Home'>Home</Link></li>
           <li><Link to='/about'>About</Link></li>
           <li><Link to='/Products'>Products</Link></li>
           <li><Link to='/contact'>Contact</Link></li>
           <li><Link to='/Register'>Register</Link></li>
        </ul>
    </nav>
  )
}
