import React, { useState } from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
function Login() {
    const navigate=useNavigate();
    const [user,setUser]=useState({
      email:"",
      password:""
    });
    const handleType=(e)=>{
      setUser({...user,[e.target.name]:[e.target.value]})
    }
    const handleSubmit=(e)=>{
      e.preventDefault();
      console.log(user)
      axios.post("http://localhost:2000/log",user)
      .then((res)=>{
        console.log("SUCCESS:",res.data);
        navigate('/msg')
      })
      .catch((err)=>{console.log("AXIOS ERROR:",err.message)})
    }                 
  return (
    <div class="container2">
        <form class="form1">
        <h1>Login</h1>
        <div class="one">
        <label class="lab">Email</label>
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

export default Login;