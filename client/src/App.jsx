import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import LandingScreen from './pages/LandingScreen'
import Feedback from './pages/Feedback'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes >
          <Route path='/' element={<AppLayout />}>
            <Route index element={<LandingScreen/>} />
            <Route path='/feedback' element={<Feedback/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App