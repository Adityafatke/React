import React from 'react'
import { useContext } from 'react'
import CounterContext from './CounterContext';

const Decrement = () => {

    const {count,setcount}=useContext(CounterContext);

  return (
<button onClick={()=>setcount(count-1)} className="bg-gray-700 hover:bg-gray-800 text-white font-semibold w-20 h-10 text-2xl rounded-lg shadow-md transition duration-200">
  -
</button>
  )
}

export default Decrement