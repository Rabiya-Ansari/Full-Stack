import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import LandingScreen from './pages/LandingScreen'
import Feedback from './pages/Feedback'
import AdminListing from './pages/AdminListing'
import { Toaster } from 'react-hot-toast'
import DashboardLayout from './layout/DashboardLayout'
import Home from './pages/portal/Home'

import Read from './pages/portal/Read'
import Create from './pages/portal/Create'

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

           <Route path='/dashboard' element={<DashboardLayout />}>
            <Route index element={<Home/>}/>
            <Route path='create' element={<Create/>} />
            <Route path='read' element={<Read/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App