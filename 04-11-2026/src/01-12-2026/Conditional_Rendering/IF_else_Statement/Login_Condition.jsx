import React,{useState} from 'react'

function Login_Condition() {
    const [isLogged,setIsLogged]=useState(false);

    if(isLogged){
       return (
        <div>
            <h2>Welcome user!</h2>
            <button onClick={()=>{setIsLogged(false)}}>Logout</button>
        </div>
       );
    }else{
        return(
            <div>
                <h2>Please login to continue</h2>
                <button onClick={()=>{setIsLogged(true)}}>Login</button>
            </div>
        );
    }
}

export default Login_Condition;