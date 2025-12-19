import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './assets/components/Navbar'
import {Routes, Route} from 'react-router-dom'
import Home from './assets/pages/Home'
import Service from './assets/pages/Service'

function App() {
  

  return (
    <>
    <Navbar/>

    <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/services"element={<Service/>}/>
    </Routes>

      
    </>
  )
}

export default App
