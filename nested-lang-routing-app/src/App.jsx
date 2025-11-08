import React from 'react'
import Reactpage from './Components/Reactpage'
import ComponentPage from './Components/Component'
import PropsPage from './Components/Props'
import StatePage from './Components/State'
import HistoryPage from './Components/History'
import Navbar from './Components/Navbar'
import HooksPage from './Components/Hooks'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Friend from './Components/Friend'
import { Contact } from './Components/Contact'

// Simple error page (if not already created)
function ErrorPage() {
  return <h1 style={{ textAlign: "center", marginTop: "50px" }}>404 Page Not Found</h1>
}

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Nested routes under Reactpage */}
        <Route path='/Reactpage' element={<Reactpage />}>
          <Route path='History' element={<HistoryPage />} />
          <Route path='Hooks' element={<HooksPage />} />
          <Route path='Component' element={<ComponentPage />} />
          <Route path='Props' element={<PropsPage />} />
          <Route path='State' element={<StatePage />} />
        </Route>
          <Route path=':id' element={<Contact/>}/>

        {/* Error Page */}
        <Route path='/Error' element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
