import { memo, useState, useCallback } from 'react'


const Child=memo(({handleClick})=>{
 console.log("Child Component rendering");
 return (
    <button onClick={handleClick}>Child Button</button>
 );
});

function Simple_Examle() {
    const [count,setCount]=useState(0);
    const handleClick=useCallback(()=>{
        alert("Hello React");
    },[]);
  return (
    <div>
        <h2>Simple_Examle</h2>
        <h2>Count:{count}</h2>
        <button onClick={()=>{setCount(count+1)}}>Increase</button>
        <Child handleClick={handleClick}/>
    </div>
  )
}
export default Simple_Examle;