import React from 'react'
import { useState } from 'react'

export const Counter_Task = () => {

   const[count,SetCount]= useState(10); 
   
const incre = ()=>{
    count < 30 ? SetCount(count+1) : "";
}

const decre = ()=>{
    count > 0 ? SetCount(count-1) : "";
}
  return (
    
    <div className='flex  justify-center items-center gap-5 mt-5'> 
        
            
    <h1 className='font-bold text-4xl'>{count}</h1>

    <button onClick={incre} className='h-10 border border-amber-950 w-25 text-2xl font-bold text-center rounded-2xl bg-green-600 text-white '>Click +</button>
    <button onClick={decre} className='h-10 border-2 w-25 text-2xl font-bold text-center rounded-2xl text-white bg-red-600 border-amber-950 '>Click -</button>
    
    </div>
  )
}
