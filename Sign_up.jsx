import React from 'react'
import { Link } from 'react-router-dom'

const Sign_up = () => {
  return (
  
<div className="signup-container">
    <h2>Signup Form</h2>

    <form>
        <label>Name</label>
        <input type="text" placeholder="Enter your name" required/>

        <label>Password</label>
        <input type="password" placeholder="Enter password" required/>

        <label>E-mail ID</label>
        <input type="email" placeholder="Enter email" required/>

        <label>Phone Number</label>
        <input type="text" placeholder="Enter phone number" required/>

        <div class="group">
            <label>Sex</label><br/>
            <input type="radio" name="sex" class="inline"/> Male
            <input type="radio" name="sex" class="inline"/> Female
            <input type="radio" name="sex" class="inline"/> Prefer not to say
        </div>

        {/* <label>Date of Birth</label>
        <select>
            <option>Day</option>
            <option>1</option><option>2</option><option>3</option>
        </select>

        <select>
            <option>Month</option>
            <option>Jan</option><option>Feb</option><option>Mar</option>
        </select>

        <select>
            <option>Year</option>
            <option>2000</option><option>2001</option><option>2002</option>
        </select> */}

        {/* <div class="group">
            <label>Languages Known</label><br/>
            <input type="checkbox" class="inline"/> English
            <input type="checkbox" class="inline"/> Telugu
            <input type="checkbox" class="inline"/> Hindi
            <input type="checkbox" class="inline"/> Tamil
        </div> */}
        {/* <label>Address</label>
        <textarea rows="3" placeholder="Enter your address"></textarea> */}
<input type="submit" value="Sign Up"/>
    </form>

    <div class="text">
        Already have an account? <Link to="/login">Login</Link>
    </div>
</div>
  )
}

export default Sign_up