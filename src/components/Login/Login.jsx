import React from 'react'
import './Login.css'
import { FaUser } from "react-icons/fa";
import { FaUnlockAlt } from "react-icons/fa";
import { Link } from 'react-router-dom'


const Login = () => {
  return (
    <div className='login'>
        <form action="">
            <h1>Login</h1>
            <div className='input-box'>
                <label>User name</label>
                <input type='text' placeholder='User name'required></input>
                <FaUser className='icon'/>
            </div>
            <div className='input-box'>
                <label>Password</label>
                <input type='text' placeholder='Password'required></input>
                <FaUnlockAlt className='icon'/>
            </div>
            <div className='Remember'>
                <label><input type='checkbox'/></label>
                <a href='#' Forgot Psaaword></a>
            </div>
            <button type='submit'>Login</button>

            <div className='Register'>
                <p>Don't have an account <a><Link to="/register">Register</Link></a>
</p>
            </div>


        </form>
      
    </div>
  )
}

export default Login
