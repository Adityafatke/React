import React from 'react'

function Navbar() {
  return (
    <>
    
    <nav className='flex h-17 bg-gray-800 justify-between items-center text-white px-2'>
        <div><img className='h-15' src="https://aimeta369.com/writable/uploads/logo.png?v=1.2.0" alt="" /></div>
        <ul className='flex  gap-9'>
            <li>Home</li>
            <li>About</li>
            <li>Service</li>
            <li>Income</li>  
            <li>FAQ</li>
        </ul>
        <div className='flex gap-5' >
            <button className='px-3 py-2 rounded border-2'>Login</button>
            <button className=' bg-teal-800 px-4 py-2 rounded'>join the future</button>
        </div>
    </nav>
    </> 
     )
}

export default Navbar