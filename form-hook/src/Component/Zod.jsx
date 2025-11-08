import React from 'react'
import {ZodResolver} from '@hookform/resolvers'
import { useForm } from "react-hook-form";


const Zod = () => {

const[register,handleSubmit]=useForm();
    


  return (
    <div>
  <form className="max-w-md mx-auto mt-10 p-6 bg-gray-100 shadow-md rounded-xl">
  <h2 className="text-2xl font-semibold text-center mb-6">Registration Form</h2>

  <label className="block mb-2 text-gray-700">First Name</label>
  <input {...register(firstName)}
    type="text"
    name="firstName"
    required
    className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <label className="block mb-2 text-gray-700">Last Name</label>
  <input
    type="text"
    name="lastName"
    required
    className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <label className="block mb-2 text-gray-700">Email</label>
  <input
    type="email"
    name="email"
    required
    className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <label className="block mb-2 text-gray-700">Contact Number</label>
  <input
    type="tel"
    name="contact"
    pattern="[0-9]{10}"
    placeholder="10-digit number"
    required
    className="w-full mb-6 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <button
    type="submit"
    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
  >
    Register
  </button>
</form>

    </div>
  )
}

export default Zod