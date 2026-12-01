import {useState,useeffect} from 'react'

function Post() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[error,setError]=useState(null);
    const[Loading,setLoading]=useState(false);

    const handle= async(e)=>{
        e.preventDefault();
        setLoading(true);

        try{
            const response =await fetch("https://jsonplaceholder.typicode.com/users",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    name:name,
                    email:email
                })
            });
            if(!response.ok){
                throw new Error("Failed to post the data");
            }

            const data=await response.json();
            console.log(data);
            alert("Data posted successfully");
        }
        catch(error){
            setError(error.message);
        }finally{
            setLoading(false);
        }
    }

    if(Loading) return <p>Loading...</p>
    if(error)  return <p>{error}</p>
  return (
    <div>
        <h2>Post-Method</h2>
        <form onSubmit={handle} >
          
          <label>Name:
            <input 
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e)=>{setName(e.target.value)}}
           />
          </label>

          <label>Email:
            <input 
            type="email"
            placeholder='Enter your email'
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
             />
          </label>

         <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Post