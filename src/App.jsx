import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Agents from './components/Agents/Agents'
import Guns from  './components/Guns/Guns'
import Home from './components/Home/Home' 

function App() {
  return (
    <>

    <BrowserRouter>

      <div>
        <nav>
          <ul className='navigations'>
            <li> <Link to="/"> Home </Link> </li>
            <li> <Link to="/Agents" > Agents </Link> </li>
            <li> <Link to="/Guns"> Guns</Link> </li>
          </ul>
        </nav>
      </div>
    
    
      <div>
        <Routes>
          <Route path='/Agents' element={<Agents/>} />
          <Route path='/Guns' element={<Guns/>} />
          <Route path='/' element={ <Home/> } />
        </Routes>
      </div>
  
    </BrowserRouter>

    </>
  )
}

export default App
