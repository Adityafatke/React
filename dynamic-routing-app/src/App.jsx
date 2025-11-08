import React from 'react'
import { Navbar } from './Components/Navbar'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import { Profile } from './Components/Profile'
import { ProfData } from './Components/ProfData'
import { Error } from './Components/Error'

 const App = () => {
  return (
<>
<BrowserRouter>
<Navbar/>
<Routes>
<Route path='/profile' element={<Profile/>}>
<Route path=':id' element={<ProfData/>} />
</Route>
<Route path='/*' element={<Error/>}/>

</Routes>
</BrowserRouter>

</>
  )
}
export default App
