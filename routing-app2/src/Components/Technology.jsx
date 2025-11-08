import React from 'react'

export const Technology = (props) => {
  return (
        <div className={`${props.bg} h-160 flex flex-col text-center item-center`}>
  
  <h1 className='font-bold text-2xl text-center'>{props.name}</h1>
  <h1 className='font-bold text-2xl text-center'>{props.desc}</h1>


    </div>
  )
}
