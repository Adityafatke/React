import React from 'react'
import { useState } from 'react'

export const Counter = () => {

  const [count,setCount]=useState(0);
  return (
    <>
    <div className='flex justify-center gap-5 items-center'>

    <button onClick={()=>setCount(count-1)} className='border p-5 font-bold text-4xl'>-</button>
    <h1>{count}</h1>
    <button onClick={()=>setCount(count+1)} className='border p-5 font-bold text-4xl'>+</button>
    
    </div>
    </>
  )
}
