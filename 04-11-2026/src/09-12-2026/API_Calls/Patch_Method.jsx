import {useState,} from 'react'

function Patch_Method() {
    const [name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[error,setError]=useState("");
    const[Loading,setLoading]=useState(false);
   
    const handle= async (e)=>{
         e.preventDefault();
         setLoading(true);
         setError("");

         try{
         const response= await fetch("https://jsonplaceholder.typicode.com/users/1",{
             
            method:"PATCH",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify({
                name:name,
                email:email
            })
         });
              if(!response.ok){
                throw new Error("user Updating Failed");
              }
              const data =await response.json();
              console.log(data);
              alert("User details updates particulary");
         }
         catch(error){
          setError(error.message);
         }finally{
            setLoading(false);
         }
    }
    if(Loading) return <p>Loading....</p>
    if(error) return <p>{error}</p>
  return (
   <form onSubmit={handle}>
        <h2>Patch_Method</h2>


         <label>Name:
            <input type="text"
            placeholder='Enter your name' 
            value={name}
            onChange={(e)=>{setName(e.target.value)}}
            />
         </label>
      <br /><br />
         <label>Email:
            <input type="email"
            placeholder='Enter your mail' 
            value={email}
            onChange={(e)=>{setEmail(e.target.value)}}
            />
         </label>
      <br /><br />
             <button type="submit">Submit</button>
          </form>
  )
}

export default Patch_Method;