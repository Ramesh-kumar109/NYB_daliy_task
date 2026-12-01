import React,{useState,useEffect} from 'react'

function With_dependency() {
    const [count,setCount]=useState(0);
    const[name,setName]=useState("Ramesh kumar");

    useEffect(()=>{
        console.log("State changed "+" "+ count+" " +name);
    },[count,name]);

    const handle=()=>{setCount(count+1)};
    const handle2=()=>{setCount(count-1)};
    const Changename=()=>{setName("Lionking")};
  return (
    <div>
        <h2>With_dependency</h2>

        <h2>count:{count}</h2>

        <h2>name:{name}</h2>
        <button onClick={handle}>Increase</button>
        <br />
        <br />
        <button onClick={handle2}>Decrease</button>
        <br />
        <br />

        <button onClick={Changename}>Change Name</button>
    </div>
  )
}

export default With_dependency