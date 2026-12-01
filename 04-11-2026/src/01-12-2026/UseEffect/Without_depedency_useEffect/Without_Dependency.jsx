import React,{useEffect,useState} from 'react'

function Without_Dependency() {
    const [count,setCount]=useState(0);

    useEffect(()=>{
     console.log("count:",count);   
    });

    const handle=()=>{setCount(count+1)};
  return (
    <div>
        <h2>Without_Dependency</h2>
        <h2>Count:{count}</h2>

        <button onClick={handle}>+</button>
    </div>
  )
}

export default Without_Dependency;
