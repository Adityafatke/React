import React from 'react'

const Cars = (props) => {
  let  {name,price,status,url}=props;
  return (
    <div>
        <div className='  h-[305px] w-[360px] text-center shadow-2xl  rounded-3xl' >
            <img src={url} alt=""  className='justify-center flex items-center h-55 w-100  rounded-2xl p-2' />
            <h3 className='font-bold text-2xl'>{name}</h3>
            <h5 className='font-bold'>{status}</h5>
            <p className='font-black'>Rs.{price}</p>
           </div>
    </div>
  )
}

export default Cars;