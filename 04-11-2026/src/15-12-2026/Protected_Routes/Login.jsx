import React from 'react'
import { useNavigate } from 'react-router'

function Login() {
    const Navigate=useNavigate();
    const handle=()=>{
        localStorage.setItem("login","true");
         Navigate("/Admin_Dashboard");   
         console.log("successfully login");
    };

  return (
    <div>
        <h2>Login</h2>
        <h2>please login here otherwise you won't permitted here  </h2>

        <button onClick={handle}>Login</button>

    </div>
  )
}

export default Login;