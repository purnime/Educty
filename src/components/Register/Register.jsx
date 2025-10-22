import React from 'react';
import './Register.css';
import { Link } from 'react-router-dom'


const Register = () => {
  return (
    <div className='login'>
      <form>
        <h1>Register</h1>

        <div className='input-box'>
          <label>Full Name</label>
          <input type='text' placeholder='Enter your full name' required />
          
        </div>

        <div className='input-box'>
          <label>Email</label>
          <input type='email' placeholder='Enter your email' required />
          
        </div>

        <div className='input-box'>
          <label>Password</label>
          <input type='password' placeholder='Create a password' required />
          
        </div>

        <div className='input-box'>
          <label>Confirm Password</label>
          <input type='password' placeholder='Confirm your password' required />
          
        </div>

        <button type='submit'>Register</button>

        <div className='Register'>
          <p>Already have an account? <a><Link to="/login">Login</Link></a></p>
        </div>
      </form>
    </div>
  );
};

export default Register;
