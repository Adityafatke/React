import React from 'react'
import { Button } from './Component/Button'
import { Event } from './Component/Event'
import { Task } from './Component/Task'

 const App = () => {
  return (
    <div className='flex  '>
    {/* <div> </div> */}
    {/* <Button bgcolor='bg-blue-950' textclr='text-white' t>Submit</Button>
    <Button bgcolor='bg-gray-500' textclr='text-green-300'>Reset</Button>
    <Button bgcolor='bg-blue-500' textclr='text-white'>Save</Button>
    <Button bgcolor='bg-red-950' textclr='text-green-300'>Delete</Button>
    <Button bgcolor='bg-blue-950' textclr='text-white'>Update</Button>
    // <Event/> */}
    {/* <Event/> */}
    <Task/>
    </div>
  )
}
export default App
