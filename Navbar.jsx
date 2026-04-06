import React from 'react'
import {Link} from 'react-router-dom'
import {useState} from 'react'

const Navbar = () => {

    const [menu, setMenu] = useState("home")

  return (
    <div className='navbar'>
        <h1>Ice <span>Cream</span></h1>
        <ul>
           <Link onClick={()=>setMenu("home")} className={menu === "home" ? "links active" : "links"} to="/"> <li>Home</li></Link>
           <Link onClick={()=>setMenu("about")} className={menu === "about" ? "links active" : "links"} to="/about"> <li>About</li></Link>
           <Link onClick={()=>setMenu("myorders")} className={menu === "myorders" ? "links active" : "links"} to="/myorders"> <li>My Orders</li></Link>

        </ul>
        <Link to="/login"> <button>Login</button></Link>

    </div>
  )
}

export default Navbar