import React,{useState,useCallback} from 'react'
import Child from './Child_cart';

function Parent_method() {
    const[count,setCount]=useState(0);
    const addtocart=useCallback(()=>{
        console.log("Product to added carts");
    },[]);
  return (
    <div>
        <h3>Parent_method</h3>
        <h2>count:{count}</h2>
        <button onClick={()=>{setCount(count+1)}}>+</button>
        <br />
        <br />
        <button onClick={()=>{setCount(count-1)}}>-</button>
        <br />
        <br />
         <Child handleClick={addtocart}/>
    </div>
  )
}

export default Parent_method;