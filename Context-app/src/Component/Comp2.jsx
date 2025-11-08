import React from 'react'
import Comp3 from './Comp3'
import { useState } from 'react'

const Comp2 = () => {
const [name,setName]=useState("Aditya");

  return (
    <div className='p-10 border border-red-500 rounded-2xl'>
        Comp2
        <Comp3/>
        </div>
  )
}

export default Comp2