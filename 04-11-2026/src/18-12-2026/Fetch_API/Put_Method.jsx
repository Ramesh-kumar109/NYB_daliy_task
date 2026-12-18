import { useState } from 'react'

function Put_Method() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[error,setError]=useState("");
    const[Loading,setLoading]=useState(false);

    const handleSubmit = async (e)=>{
                e.preventDefault();
        
                setError("");
                setLoading(true);

                try{
                    const response=await fetch("https://jsonplaceholder.typicode.com/users/1",{
                        method:"PUT",
                        headers:{
                            "Content-type":"application/json"
                        },
                        body:JSON.stringify({
                            name:name,
                            email:email
                        })
                    });

                           if(!response.ok){
                            throw new Error ("Failed to put data");
                           }
                    const data= await response.json();
                     console.log(data);
                     alert("sucessfully update data");
                }
                catch(error){
                    console.log(error.message)
                    setError(error.message)
                }finally{
                    setLoading(false);
                }
    }

    if(Loading) return <p>Loading...</p>
    if(error) return <p>{error}</p>

  return (
    <div>
        <h2>Put_Method</h2>
 
         <form onSubmit={handleSubmit}>
            <label>Name:
                <input type="text"
                placeholder='Enter your Name'
                value={name}
                onChange={(e)=>{setName(e.target.value)}}
                />
            </label>
            <br /><br />

            <label>Email:
                <input type="email"
                placeholder='Enter your email'
                value={email}
                onChange={(e)=>{setEmail(e.target.value)}}
                />
            </label>

            <br /><br />
            <button type="submit">submit</button>
         </form>

    </div>
  )
}

export default Put_Method;