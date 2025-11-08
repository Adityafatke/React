import React from 'react'

export const Task = () => {
             let i=0;
   
    function Showdata()
    {
         i++;
        alert(`click ${i}`)
    }
  return (
    <>
    <button onClick={(()=>Showdata(1))}>Click</button>
    </>
  )
}
