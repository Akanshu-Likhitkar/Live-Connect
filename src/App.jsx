import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'   
import Room from './Pages/Room'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />   
        <Route path="/room/:roomID" element={<Room />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
