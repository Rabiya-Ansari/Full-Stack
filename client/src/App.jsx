import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import LandingScreen from './pages/LandingScreen'
import Feedback from './pages/Feedback'
import AdminListing from './pages/AdminListing'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <>
    <Toaster/>
      <BrowserRouter>
        <Routes >
          <Route path='/' element={<AppLayout />}>
            <Route index element={<LandingScreen/>} />
            <Route path='/feedback' element={<Feedback/>} />
            <Route path='/admin-listing' element={<AdminListing/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App