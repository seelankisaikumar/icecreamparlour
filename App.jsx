import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import MyOrders from './pages/MyOrders'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Sign_up from './pages/Sign_up'

const App = () => {
  return (
    <div> <Navbar/>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/myorders' element={<MyOrders/>}/>
        <Route path='/signup' element={<Sign_up/>}/>

      </Routes>
     
      <Footer/>

    </div>
  )
}
export default App