// import React from 'react'
// const 
// Login = () => {
//   return (
//     <div>
//         <h1>Login</h1>
//         <div className='login-form'>
//             <input type="text" placeholder='Username' />  
//             <input type="password" placeholder='Password' />
//             <button>Login</button>
//         </div>
//     </div>
//   )
// }

// export default Login
import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-container">
    <h2>Login</h2>

    <form>
        <label>Email</label>
        <input type="email" placeholder="Enter your email" required/>

        <label>Password</label>
        <input type="password" placeholder="Enter your password" required/>

        <button type="submit">Login</button>
    </form>

    <div className="text">
        Don’t have an account? <Link to="/signup">Sign up</Link>
    </div>
    </div>

  );
}

export default Login