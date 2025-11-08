import React from 'react'


function User({name,location,picture,email,phone}) {
  return (
    <>
    <div className='h-90 font-bold rounded-2xl w-85 bg-white  flex flex-col items-center text-center shadow-2xl '>
        <div className='flex flex-col ' ><img className=' h-50 w-80 rounded-2xl' src={picture.large} alt="" /></div>
        <h1>{name.title} {name.first} {name.last}  </h1>
        <h1>Address: {location.street.name}</h1>
        <h1>Gmail: {email}</h1>
        <h1>Mob. {phone}</h1>
    </div>
    </>
  )
}

export default User