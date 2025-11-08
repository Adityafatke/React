import React from 'react'
import { useState } from 'react'

export const Formapp = () => {
    const [name,SetName]=useState('');
    const [username,SetUserName]=useState("");
const SetData=()=>{
  SetUserName(name)

}
  return (<>
  
<div className='bg-violet-300 h-30 w-90 flex flex-col gap-3 items-center rounded-3xl'>
<label >Enter Name Here..!!</label>
<input onChange={(e)=>SetName(e.target.value)} className='border bg-amber-100 w-50' type="text" />
<button onClick={SetData} className='bg-blue-500 p-2 w-40 rounded-2xl'>Submit</button>

    </div>

    <div>
      <h1>{username}</h1>
    </div>
    </>
  )
}
