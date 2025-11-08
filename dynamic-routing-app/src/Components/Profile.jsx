import React from 'react'
import data from '../Data.json'
import { Link, Outlet } from 'react-router-dom'

export const Profile = () => {
  return (
    <>   
    <div className='flex gap-25 mt-5'>

<div className="bg-violet-500 text-white font-bold rounded-2xl shadow-lg 
                w-64 p-6 flex flex-col gap-4 items-center justify-center 
                hover:bg-violet-600 h-[91vh] transition-all duration-300">
        {
            data.map((item)=>(<Link key={item.id} to={`${item.id}`}><h1 className='py-3  hover:outline-amber-200 '>{item.name}</h1></Link>))
        }
    </div>
<div>

    <Outlet/>
        </div>
</div>
    </>

  )
}
