import React from 'react'
import { useContext } from 'react'
import CounterContext from './CounterContext'

const DisplayValue = () => {
    const{count}=useContext(CounterContext)
  return (
<h1 className="text-4xl font-bold text-gray-800 text-center select-none">
  {count}
</h1>
  )
}

export default DisplayValue