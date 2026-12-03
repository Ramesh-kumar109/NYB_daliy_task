import React,{useRef} from 'react'

function Useref_Focus() {

    const count=useRef(0);
    const handle=()=>{
        count.current++;
        console.log("count",count);
    }
  return (
    <div>
        <h2>Count:{count.current}</h2>
         <button onClick={handle}>Increment</button>
    </div>
  )
}

export default Useref_Focus;