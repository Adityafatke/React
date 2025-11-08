import React from 'react'
import data from '../Data.json'
import { useParams } from 'react-router-dom'

export const ProfData = () => {

    const {id} = useParams();
    console.log(id);
    
    const user=data.find((item)=>item.id==id)

  return (
    <>
    <div>
        {
            <>
            <div className="flex flex-col items-center bg-white shadow-lg rounded-2xl p-6 w-80 h-95 mx-auto mt-5">
  <img src={user.imgLink}  alt={user.name} className="w-55 h-55 rounded-2xl  object-cover border-4 border-violet-400 shadow-md mb-4"/>
  <i className="text-xl font-semibold text-violet-700 mb-1">{user.name}</i>
  <i className="text-gray-600 mb-1">{user.email}</i>
  <i className="text-gray-600">{user.mob}</i>
</div>
            </>
            
        }
    </div>
        </>
  )
}
