import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import LandingScreen from './pages/LandingScreen'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes >
          <Route path='/' element={<AppLayout />}>
            <Route index element={<LandingScreen/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App