import React,{useState,useEffect} from 'react'

function UseEffect() {
    const[count,setCount]=useState(0);

    useEffect(()=>{
      console.log("count",count);
    },[count]);

    const handle=()=>{setCount(count+1)};
  return (
    <div>
        <h2>UseEffect</h2>
        <h2>count:{count}</h2>

       <button onClick={handle}>Increase</button>

    </div>
  );
}

export default UseEffect;