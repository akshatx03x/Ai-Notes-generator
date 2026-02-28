import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import Auth from './pages/auth'
import { useEffect } from 'react'
import { getCurrentUser } from './services/api.js'

export const serverUrl= "http://localhost:3000"
const App = () => {
  useEffect(()=>{
    getCurrentUser()
  })
  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/auth' element={<Auth/>} />
    </Routes>
    </>
  )
}

export default App
