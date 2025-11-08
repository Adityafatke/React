import React from 'react'
import Rcb from './Components/Rcb'
import Mi from './Components/Mi'
import Kkr from './Components/Kkr'
import Rr from './Components/Rr'
import Csk from './Components/Csk'
import Navbar from './Components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router'

function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar/>

    <Routes>
      <Route path='/Rcb' element={<Rcb/>}/>
      <Route path='/Mi' element={<Mi/>}/>
      <Route path='/Kkr' element={<Kkr/>}/>
      <Route path='/Rr' element={<Rr/>} />
      <Route path='/Csk' element={<Csk/>}/>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App