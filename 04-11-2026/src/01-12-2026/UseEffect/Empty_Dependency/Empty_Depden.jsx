import {useState,useEffect} from 'react'

function Empty_Depden() {
    const[count,setCount]=useState(0);
    useEffect(()=>{
       console.log("count:"+count);
    },[]);

    const handle=()=>{setCount(count+1)};
  return (
    <div>
        <h2>Empty_Depden</h2>
        <h2>count:{count}</h2>
        <button onClick={handle}>+</button>
    </div>
  )
}

export default Empty_Depden;