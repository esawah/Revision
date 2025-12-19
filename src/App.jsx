import React from 'react'
import { BrowserRouter, Routes, Router, Route } from 'react-router-dom'
import Home from './pages/Home'
import FdRent from './pages/FdRent'
import FdJersey from './pages/FdJersey'
import Navbar from './components/Layout/Navbar'
import WhatsAppButton from './components/common/WhatsAppButton'

const App = () => {
  return (
    <>
    <WhatsAppButton/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/mobil' element={<FdRent />} />
        <Route path='/jersey' element={<FdJersey />} />
      </Routes>
    </>
  )
}

export default App
