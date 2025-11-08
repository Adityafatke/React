import React from 'react'

function Product({category,images,price,title}) {
  return (
    <>
     <div className='h-90 font-bold rounded-2xl w-85 bg-white  flex flex-col items-center text-center shadow-2xl '>
        <div className='flex flex-col ' ></div>
        <h1><img src={images}  /></h1>
        <h1>{category}   </h1>
        <h1>Rs.{price}</h1>
        <h1>{title}</h1>
    </div>
   
    </>
  )
}

export default Product