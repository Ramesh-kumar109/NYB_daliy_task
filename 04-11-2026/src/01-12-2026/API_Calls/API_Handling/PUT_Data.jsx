import { useState } from 'react'

function PUT_Data() {

    const [name,setName]=useState("sanjay kumar");
    const [email,setEmail]=useState("rameshcs@12345gmail.com");
    const [error,setError]=useState(null);
    const [loading,setLoading]=useState(false);

    
     
        const handle=async (e)=>{
         e.preventDefault();
         setLoading(true);
         setError(null);

         try{
                const response= await fetch("https://jsonplaceholder.typicode.com/users/1",{
                    method:"PUT",
                    headers:{
                        "Content-type":"application/json"
                    },
                    body:JSON.stringify({
                        name:name,
                        email:email
                    })
                })

                      if(!response.ok){
                        throw new Error("Failed to fetch the Data");
                      }
                      const data=await response.json();
                      console.log(data);
                      alert("Values updated successfully");
         }
         catch(error){
            setError(error.message);
         }finally{
            setLoading(false);
         }
        }
    

    if(loading) return <p>Loading....</p>
    if(error) return <p>{error}</p>
  return (
    <div>
        <h2>PUT_Data</h2>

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

         <button type="submit" disabled={loading}>Submit</button>
        </form>
    </div>
  )
}

export default PUT_Data;