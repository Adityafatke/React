import React from 'react'
import Increment from './Increment'
import Decrement from './Decrement'
import DisplayValue from './DisplayValue'
import CounterContext from './CounterContext'

const Counter = () => {
  return (
    <>
    <h1 className='font-bold flex '></h1>
    <div className='flex gap-5'>
      <Increment/>
      <DisplayValue/>
      <Decrement/>
    </div>
    
    </>
  )
}

export default Counter