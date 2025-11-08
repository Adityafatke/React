import React from 'react'
import { useState } from 'react'

export const Register = () => {
  const [name , setName]=  useState();
  const [mail , setmail]=  useState();
  const [mob , setMob]=  useState();
  const [city , setCity]=  useState();

  function ShowData()
  {

  }
  return (
    <div className='mt-5 flex gap-5 p-5'>

        <input placeholder='Enter a Name ' className='border-amber-400 p-2 outline-1 '  type="text" />
        <input placeholder='Enter a Emai ' className='border-amber-400 p-2 outline-1 '  type="text" />
        <input placeholder='Enter a Number ' className='border-amber-400 p-2 outline-1 '  type="number" />
        <input placeholder='Enter a City ' className='border-amber-400 p-2 outline-1 '  type="text" />
        <button className='border-amber-400 p-2 outline-1 ' onClick={ShowData} >Register</button>
    </div>
  )
}
