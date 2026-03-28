import React from 'react'
import Login from './Login.jsx/Login'
import Register from './Register.jsx/Register'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Message from './Message/Message';
function App() {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path='/' element={<Register/>}/>
            <Route path='/log' element={<Login/>}/>
            <Route path='/msg' element={<Message/>}/>
        </Routes>
        </BrowserRouter>  
    </div>
  )
}

export default App;