import React from 'react'
import { NavLink, Outlet } from 'react-router'
import { Link } from 'react-router'

export const Techstack = () => {
  return (
    <>
    <div className='flex gap-5 px-5 bg-gray-700 h-[91.5vh]'>
<ul>
        <li><NavLink className={({isActive})=>(isActive?'text-red-500 text-3xl underline font-bold':'font-bold text-gray')} to="html">Html</NavLink ></li>
        <li><NavLink className={({isActive})=>(isActive?'text-red-500 text-3xl underline font-bold':'font-bold text-gray')} to="css">Css</NavLink ></li>
        <li><NavLink className={({isActive})=>(isActive?'text-red-500 text-3xl underline font-bold':'font-bold text-gray')} to="javascript">Javascript</NavLink ></li>
        {/* className={({isActive})=>(isActive?"bg-amber-300":"")} */}
    </ul>
    <Outlet/>
    </div>
    </>
  )
}
