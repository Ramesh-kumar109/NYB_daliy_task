import { useState } from 'react'

function Post_Method() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[error,setError]=useState("");
    const[loading,setLoading]=useState(false);

    const handlesubmit= async (e)=>{
          e.preventDefault();
          setError("");
          setLoading(true);

          try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users",{
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify({
                name:name,
                email:email
            })
          });

                 if(!response.ok){
                    throw new Error("Failed to send the data");
                 }
                 const data =await response.json();
                 console.log(data);
                 alert("sucessfully send data ");
          }catch(error){
            console.log(error.message);
            setError(error.message);
          }finally{
            setLoading(false)
          }

    }
    if(loading) return <h2>Loading....</h2>
    if(error) return <h2>{error}</h2>
  return (
    <div>
        <h2>Post_Method</h2>
        <form onSubmit={handlesubmit} >

                  <input type="text"
                  placeholder='enter your name'
                  value={name}
                  
                  onChange={(e)=>setName(e.target.value)}
                  />        
                  <br /><br />

                  <input type="email"
                  placeholder='enter your email'
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  />
                  <br /><br />
                  <button type="submit">Submit</button>
        </form>


    </div>
  )
}

export default Post_Method