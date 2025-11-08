import React from 'react'
import { useState } from 'react'
import { data } from 'react-router-dom'

export const DemoFormData = () => {

    const[Data,setData]=useState({
       name:"",
       email:"",
       password:"" 
    })
    const [NewData,setNewData]=useState({})

    const HandleChange=(e)=>{

    const {name,value}= e.target //this line stores the name =name and value =value of input box
    setData({...Data,[name]:value}) //in this line we are initilizing the our object at runtime
                                
    }
    const OnSubmit=(e)=>
    {
    e.preventDefault();
     setNewData({...Data})
    }
    

  return (
    <>
      <div className="flex justify-center gap-10">
      <div className="border p-4 mt-5">
        <h1>From</h1>
        <form  className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Enter a Name"
            name="name"
            onChange={HandleChange}
           
            className="border p-2"
          />
          <input
            type="text"
            placeholder="Enter a Email"
            name="email"
            className="border p-2"
           onChange={HandleChange}

          />
          <input
            type="text"
            placeholder="Enter a Password"
            name="password"
            className="border p-2"
            onChange={HandleChange}

          />
          <button onClick={OnSubmit} className="border p-2 rounded-2xl bg-green-800 font-extrabold text-white">
            Submit
          </button>
        </form>
      </div>

      <div className="border p-4 mt-5 w-50">
                <h1>From Data</h1>
                <h1>Name:{NewData.name}</h1>
                <h1>Email:{NewData.email}</h1>
                <h1>Password:{NewData.password}</h1>

      </div>
    
    </div>

  </>
  )}
