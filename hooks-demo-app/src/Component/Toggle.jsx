import React from 'react'
import { useState } from 'react'

export const Toggle = () => {

  const[val,setVal]=useState()                                         

 
   
  return (
    <>
    <div>

    <div></div>
    <button onClick={()=>setVal(!val)} >Show</button>

    <div>
      {
        val && <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod at rerum tenetur consequatur dolores ab nulla? Dignissimos, totam odit assumenda, vero, cupiditate nam magnam ex reprehenderit sint maiores maxime culpa?</p>
      }
    </div>

    </div>

      </>
    
  )
}
