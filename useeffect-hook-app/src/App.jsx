import React from 'react'
import { Navbar } from './Component/Navbar'
import {BrowserRouter, Form, Route, Routes} from 'react-router-dom'
import { Home } from './Component/Home'
import { About } from './Component/About'
import { Contact } from './Component/Contact'
import { Products } from './Component/Products'
import { Formapp } from './Component/Form'
import {FormData} from './Component/FormData'
import { DemoFormData } from './Component/DemoFormData'
import RegisterForm from './Component/RegisterForm'

export const App = () => {
  return (
    <div className=''>

      <BrowserRouter>
      <Navbar/>
      {/* <FormData/> */}
      {/* //<Formapp/> */}
      {/* <DemoFormData/> */}
     
      
      <Routes>
        <Route path='/Home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/Register' element={ <RegisterForm/>}/>
      </Routes>

      
      </BrowserRouter>
    </div>
  )
}
