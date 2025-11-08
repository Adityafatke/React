import React from 'react'
import { NavLink } from "react-router-dom";


export const Profile = (props) => {
  return (
    <><div className='flex justify-around mx-5 my-5'>
     <div className='h-100 py-5 flex flex-row rounded-2xl bg-blue-500 w-75'>
        <ul className='font-bold text-2xl text-white px-8'>
            <li className='py-5' ><NavLink  className={({isActive})=>(isActive?"bg-amber-300":"")} to="/Aditya" >Aditya Fatke</NavLink></li>
            <li className='py-5' ><NavLink className={({isActive})=>(isActive?"bg-amber-300":"")}  to="/Abhijit">Abhijit Ruikar</NavLink></li>
            <li className='py-5' ><NavLink className={({isActive})=>(isActive?"bg-amber-300":"")}to="/Prathamesh">Prathamesh Bhosale</NavLink> </li>
            <li className='py-5' ><NavLink className={({isActive})=>(isActive?"bg-amber-300":"")}to="/Vishal">Vishal Sable</NavLink> </li>
            <li className='py-5' ><NavLink className={({isActive})=>(isActive?"bg-amber-300":"")}to="/Vaibhav">Vaibhav Rokade</NavLink> </li>
        </ul>
    </div>
    
   <div className='text-white shadow font-bold flex flex-col items-center bg-blue-500 h-100 rounded-2xl w-80'>
  <img 
    className='h-50 w-50 rounded-full' 
    src="https://static.vecteezy.com/system/resources/thumbnails/042/714/998/small_2x/3d-illustration-real-estate-real-estate-agent-male-png.png" 
    alt="" 
  />
  <h1>Name:{props.name}</h1>
  <h1>Role:{props.role}</h1>
  <h1>Company:{props.company}</h1>
  <h1>Experience:{props.experience}</h1>
  <h1>Salary:{props.salary}</h1>
  <h1>About Developer:{props.about}</h1>
</div>
</div>
</>
  )
}
