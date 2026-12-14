import React, { useState,useMemo } from 'react'

function UseMemo() {
    const[count,setCount]=useState(0);
    const[number,setNumber]=useState(0);


    // using usememo hook
    const handle=useMemo(()=>{
        console.log("Re rendering values",);
        return number*10;
    },[number]);

    const handleinc=()=>{setCount(count+1)};
    const handledec=()=>{setCount(count-1)};
  return (
    <div>

        <h2>UseMemo method</h2>
        <p>usememo method which is used to perform optimization. it is store the result of calculation and reuses
            that result when the dependencies have not changed.
        </p>
        <h2>Count:{count}</h2>

        <button onClick={handleinc}>+</button>
        <br /><br />
        <button onClick={handledec}>-</button>
        <br /><br />

        <h2>Number:{number}</h2>
        <button onClick={()=>{setNumber(number+1)}}>Change the number</button>

        <h2>result:{handle}</h2>

    </div>
  );
}

export default UseMemo;