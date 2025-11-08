import React from 'react'
import { useContext } from 'react'
import DemoContext from '../Context/Context'

const Comp4 = () => {
    const {name,setName}=useContext(DemoContext)
  return (
    <div className='p-10 border border-red-500 rounded-2xl'>Comp4
    <h1>{name}</h1>
    <button onClick={()=>setName('Abhi')}>Change Name</button>
    </div>
  )
}

export default Comp4