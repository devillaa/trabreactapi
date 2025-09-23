import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Agents from './components/Agents/Agents'
import Guns from  './components/Guns/Guns'

function App() {
  return (
    <>

    <BrowserRouter>

      <div>
        <nav>
          <ul>
            <li> <Link to="/Agents" > Agents </Link> </li>
            <li> <Link to="/Guns"> Guns</Link> </li>
          </ul>
        </nav>
      </div>
    
    
      <div>
        <Routes>
          <Route path='/Agents' element={<Agents/>} />
          <Route path='/Guns' element={<Guns/>} />
          <Route/>
        </Routes>
      </div>
  
    </BrowserRouter>

    </>
  )
}

export default App
