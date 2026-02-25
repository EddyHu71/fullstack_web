import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import myImage from "./assets/logo/warehouse.png"


function Login() {

  return (
    <>
      <div>
        <img src= {myImage}/>
        <h1>Login</h1>
        <input type="text" placeholder='Masukkan username' name='username'/>
        <input type="password" placeholder='Masukkan password' name='password'/> 
        <button>
            Login
        </button>
      </div>
    </>
  )
}

export default Login
