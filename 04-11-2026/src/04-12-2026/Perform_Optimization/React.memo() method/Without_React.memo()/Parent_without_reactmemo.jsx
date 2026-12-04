import React,{useState} from 'react'
import Child_Without_Reactmemo from './Child_Without_Reactmemo'
function Parent_without_reactmemo() {
    const [count,setCount]=useState(0);
  return (
    <div>
        <h2>Parent_without_reactmemo</h2>
        <h2>count:{count}</h2>

        <button onClick={()=>{setCount(count+1)}}>Increment</button>
        <Child_Without_Reactmemo name="ramesh kumar.A"/>
    </div>
  )
}

export default Parent_without_reactmemo;