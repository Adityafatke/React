import React from 'react'
import { Link } from 'react-router'

function Navbar() {
  return (
    <>
     <nav className='h-15 w-[100%] flex justify-center items-center'>
        <ul className='flex gap-10 text-2xl font-bold cursor-pointer'>
            <li> <Link to="/">Home</Link></li>
            <li> <Link to="/Services">Services</Link></li>
            <li><Link to="/techstack">TechStack</Link></li>
            <li> <Link to="/About">About</Link></li>
            <li> <Link to="/Contact">Contact</Link></li>
        </ul>
    </nav>
   
    </>
  )
}

export default Navbar