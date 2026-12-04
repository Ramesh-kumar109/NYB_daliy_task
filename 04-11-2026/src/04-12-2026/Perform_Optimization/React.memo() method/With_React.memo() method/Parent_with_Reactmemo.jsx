import React,{useState} from 'react'
import Child_With_memo from './Child_With_Reactmemo';
function Parent_with_Reactmemo() {
    const [count,setCount]=useState(0);
  return (
    <div>
        <h2>Parent_with_Reactmemo</h2>
         <h2>Count:{count}</h2>

         <button onClick={()=>{setCount(count+1)}}>Increase</button>
         <br />
         <br />
         <button onClick={()=>{setCount(count-1)}}>Decrease</button>
         <br />
         <br />
         <Child_With_memo name="Ramesh kumar A"/>
    </div>
  )
}

export default Parent_with_Reactmemo