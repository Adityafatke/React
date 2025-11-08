import React from 'react'

export const Button = ({children,bgcolor,textcolor}) => { 

    return (
    <div >

        <button  className={` ${bgcolor} m-2   p-3 text-2xl w-30 rounded-2xl font-bold text-white`}>{children}</button>

        </div>
  )
}
