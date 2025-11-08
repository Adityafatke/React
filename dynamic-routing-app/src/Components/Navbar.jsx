import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export const Navbar = () => {
  return (
    <>
    <nav className='flex h-15 justify-center items-center bg-violet-500'>

        <ul className='flex font-bold text-white text-2xl gap-10'>
            <Link to='ba'><li>Home</li></Link>
            <Link to='profile'><li>Employee</li></Link>
            <Link to='job'><li>JobInfo</li></Link>
            <Link to='ha'><li>Contact</li></Link>
            <Link to='n'><li>About</li></Link>
        </ul>
    </nav>
    <div>
        
        <Outlet/>
    </div>
    </>
  )
}
