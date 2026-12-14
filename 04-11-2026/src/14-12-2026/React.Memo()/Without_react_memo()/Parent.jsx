import React, { useState } from 'react'
import Student from './Student';

function Parent() {
    const[count,setCount]= useState(0);
    const Sname="Ramesh kumar A";
  return (
    <div>
        <h2>Parent</h2>

        <h2>count:{count}</h2>
        <button onClick={()=>{setCount(count+1)}}>increment</button>
        <br />
        <br />
        <button onClick={()=>{setCount(count-1)}}>Decrement</button>
        <Student name={Sname} />

    </div>
  )
}

export default Parent