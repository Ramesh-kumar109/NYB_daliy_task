import React,{useState} from 'react'

function Checkin() {
    const [isCheck,setIsCheck]=useState(false);
  return (
    <div>
        <h2>Checkin</h2>
        {isCheck ? 
        ( 
        <><h2>Welcome user!</h2>
        <button onClick={()=>{setIsCheck(false)}}>Logout</button>
        </>
         ):(
         <>
         <h2>please login Your account </h2>
         <button onClick={()=>{setIsCheck(true)}}>Login</button>
         </> )}   
    </div>
  )
}

export default Checkin;