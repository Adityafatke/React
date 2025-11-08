import React from 'react'
import Comp4 from './Comp4'

const Comp3 = ({name}) => {  
  return (
    <div className='p-10 border border-red-500 rounded-2xl'>
        Comp3
        <Comp4 />
        </div>
  )
}

export default Comp3