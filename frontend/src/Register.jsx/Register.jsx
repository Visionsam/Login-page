import React, { useState } from 'react'
import axios from 'axios'
import Login from '../Login.jsx/Login';
import {useNavigate} from 'react-router-dom'
function Register() {
    const navigate=useNavigate();
    const [user,setUser]=useState({
     username:"",
     email:"",
     password:""
    });
    const handleType=(e)=>{
      setUser({...user,[e.target.name]:[e.target.value]})
    }
    const handleSubmit=(e)=>{
      e.preventDefault()
      console.log(user)
      axios.post(' http://localhost:2000/register',user).
      then((res)=>{
        console.log('SUCCESS',res.data)
           if(res.data.success){ navigate('/')}
           else{navigate('/log')}
        })
        .catch((err) =>{ console.log("AXIOS ERROR:", err.message)})       
    }
  return (
    <div class="container">
        <form class="form1">
        <h1>Register</h1>
        <div class="one">
        <label class="lab">Username</label>
        <input type="text" placeholder='Enter the name' name='username' onChange={handleType}/>
        </div>
        <div class="two">
        <label class="lab">E-mail</label>
        <input type="email" placeholder='Enter the email' name='email' onChange={handleType}/>
        </div>
        <div class="three">
        <label class="lab">Password</label>
        <input type="password" placeholder='Enter the password' name='password' onChange={handleType}/>
        </div>
        <button type='submit' onClick={handleSubmit}>Login</button>
        
        </form>
    </div>
  )
}

export default Register;