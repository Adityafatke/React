import React from 'react'

function Navbar(props) {
  return (
    <>
    <nav className='flex h-15 bg-gray-500 items-center justify-between px-10 mb-5'>
        <div className=''><img className='h-10 w-39' src={props.url} /></div>
        <ul className='flex gap-7  text-white'>
            <li>Home</li>
            <li>About</li>
            <li>Category</li>
            <li>Products</li>
            <li>Contact</li>
        </ul>
        <div className='  gap-2'>
            <input className='h-10 ps-5 border border-2 text-white outline-none rounded-2xl ' placeholder='Search Car Here' type="text"/>
            <button className='px-5 rounded-2xl text-white border border-2 ms-3 h-10 w=30'>Search</button>
        </div>
    </nav>
    </>
  )
}

export default Navbar