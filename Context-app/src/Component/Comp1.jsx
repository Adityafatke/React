import React from 'react'
import Comp2 from './Comp2'
import { useContext } from 'react'
import DemoContext from '../Context/Context'

const Comp1 = () => {
        const {name}=useContext(DemoContext)

  return (
    <div className='p-10 border border-red-500 rounded-2xl'>
        Comp1
        <Comp2/>
        <h1>{name}</h1>
              
        </div>
  )
}

export default Comp1