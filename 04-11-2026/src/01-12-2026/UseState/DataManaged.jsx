import React,{useState} from 'react'

function DataManaged() {
    const[count,setCount]=useState(0);

    const handle=()=>{setCount(count+1)};

    const handle2=()=>{setCount(count-1)};

    console.log("count",count);
  return (
    <div>
        <h2>DataManaged</h2>

        <h2>count:{count}</h2>

        <button onClick={handle}>Increase</button>
        <br />
        <br />
        <button onClick={handle2}>Decrease</button>
    </div>
  )
}

export default DataManaged;