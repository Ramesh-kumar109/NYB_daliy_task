import React,{useState,useCallback} from 'react'

function UseCallback_Method() {
    const[count,setCount]=useState(0);
    const handle=useCallback(()=>{
        console.log("button was clicked");
    });
  return (
    <div>
        <h2>UseCallback_Method</h2>
        <h2>Count:{count}</h2>
        <button onClick={()=>{setCount(count+1)}}>+</button>
        <br />
        <br />
        <button onClick={()=>{setCount(count-1)}}>-</button>
        <br />
        <br />
        <button onClick={handle}>Press</button>
    </div>
  )
}

export default UseCallback_Method;