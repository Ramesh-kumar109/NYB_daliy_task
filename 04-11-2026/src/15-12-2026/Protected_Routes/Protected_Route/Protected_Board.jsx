import React from 'react'
import { Navigate} from 'react-router'

function Protected_Board({children}) {
const isLoggedIn= localStorage.getItem("Login","true");
if(!isLoggedIn){
    return <Navigate to="/Page_Login" />
}
    
  return children;
}

export default Protected_Board;