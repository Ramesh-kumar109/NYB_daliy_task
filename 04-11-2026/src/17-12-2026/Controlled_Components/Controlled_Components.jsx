import { useState } from "react";

function Controlled_Components() {
    const [count,setCount]=useState(0);
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");

 
    const handleSubmit=(event)=>{
            event.preventDefault();
            //alert(`Name:${name} Email:${email} count${count}`);
            console.log(`Name:${name} Email:${email} count${count}`);
    }
     
  return (
    <div>
        <h2>Controlled_Components</h2>
        <h2>count:{count}</h2>

        <form onSubmit={handleSubmit}>

            <label>Name:
            <input type="text" 
             value={name}
             placeholder="enter your name"
             onChange={(event)=>setName(event.target.value)}
            />
            </label>     
            <br /><br />
            <label>Email: 
                <input type="email" 
                value={email}
                placeholder="Enter your email"
                onChange={(event)=>setEmail(event.target.value)}
                />
            </label>
            <br /><br />

            <button type="button" onClick={()=>setCount(count+1)}>+</button>
            <br /><br />
            <button type="button" onClick={()=>setCount(count-1)}>-</button>
             <br /><br />
             <button type="submit">Submit</button>
        </form>
                    

        
    </div>
  );
}

export default Controlled_Components;