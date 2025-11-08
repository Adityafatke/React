import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='h-16 bg-blue-600 flex items-center justify-center'>
      <ul className='text-2xl font-bold text-white flex gap-10'>
        <li>
          <Link to='/Reactpage' className='hover:text-yellow-300'>React</Link>
        </li>
        <li>
          <Link to='/Error' className='hover:text-yellow-300'>Angular</Link>
        </li>
        <li>
          <Link to='/Error' className='hover:text-yellow-300'>Next Js</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
