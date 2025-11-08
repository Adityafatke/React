import React from 'react'

function Hotel(props) {
  return (
    <>
    <div className=' h-100 w-100 rounded-4xl flex flex-col m-2  items-center bg-gray-500  shadow-2xl  text-center'>
    <img className='h-70 w-100 rounded-3xl' src={props.url}  />
    <div className='text-white font-bold'>
        <h3 className='text-2xl  '>{props.name}</h3>
        <h3 >{props.Address}</h3>
        <h3 >Rs.{props.price} <button className='h-9 bg-gray-800 px-3 rounded'>Book Now</button></h3>

    </div>

    </div>
    </>
  )
}

export default Hotel