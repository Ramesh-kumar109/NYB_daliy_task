import React from 'react'
import{increment,decrement,reset} from "./CounterSlice"
import { useDispatch, useSelector } from 'react-redux';
function Access_Data() {

    const count=useSelector((state)=>state.counter.count);
    const dispatch =useDispatch();

  return (
    <div>
        <h2>Access_Data</h2>
        <h2>Count:{count}</h2>


        <button onClick={()=>{dispatch(increment())}}>Increment</button>
        <br /><br />
        <button onClick={()=>{dispatch(decrement())}}>Decrement</button>
        <br /> <br />
        <button onClick={()=>{dispatch(reset())}}>reset</button>
    </div>
  )
}

export default Access_Data;