import React,{useState} from 'react'

function Adding_Count() {
    const [count,setCount]=useState(0);
    const handle=()=>{setCount(count+1)};
    console.log("Rendering the count:" ,`${count}`);

 
    
  return (
    <div>
        <h2>Adding_Count</h2>
        <h2>Count:{count}</h2>
        

        <button onClick={handle}>Increase Count</button>

    </div>
  )
}

export default Adding_Count;