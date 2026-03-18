
import React from 'react'
import Login from './page/Login'
import { BrowserRouter, Routes, Route } from "react-router-dom"

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App
