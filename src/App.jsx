import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Quote from './components/quote'

function App() {
  return (
    <>

    <BrowserRouter>

      <div>
        <nav>
          <ul>
            <li> <Link to="/" >Home</Link> </li>
            <li> <Link></Link> </li>
          </ul>
        </nav>
      </div>
    
    
      <div>
        <Routes>
          <Route path='/' element={<Quote/>} />
          <Route/>
          <Route/>
        </Routes>
      </div>
  
    </BrowserRouter>

    </>
  )
}

export default App
