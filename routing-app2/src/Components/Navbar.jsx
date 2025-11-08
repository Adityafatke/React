import React from 'react'
import { NavLink } from 'react-router'
import { Link } from 'react-router'

const Navbar = () => {
  return (
<>

<nav className='flex px-10 h-16 bg-blue-400 justify-center items-center'> 
    <ul className='flex gap-5 justify-center font-bold'>
        <li><NavLink className={({isActive})=>(isActive?"text-red-500":"")} to="/javascript">Javascript</NavLink></li>
        <li><NavLink className={({isActive})=>(isActive?"text-red-500":"")} to="/css">Css</NavLink></li>
        <li><NavLink className={({isActive})=>(isActive?"text-red-500":"")} to="/Html">Html</NavLink></li>
        <li><NavLink className={({isActive})=>(isActive?"text-red-500":"")} to="/react">React</NavLink></li>
        <li><NavLink className={({isActive})=>(isActive?"text-red-500":"")} to="/angular">Angular</NavLink></li>
        <li><NavLink className={({isActive})=>(isActive?"text-red-500":"")} to="/tailwind">Talwind</NavLink></li>
        </ul>
</nav>

</>
  )
}

export default Navbar