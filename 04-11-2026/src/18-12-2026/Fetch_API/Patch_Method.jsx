import{ useState } from 'react'

function Patch_Method() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[error,setError]=useState("");
    const[Loading,setLoading]=useState(false);

    const handleSubmit=async (e)=>{
                e.preventDefault();
                setError("");
                setLoading(true);

                try{
                    const response=await fetch("https://jsonplaceholder.typicode.com/users/1",{
                    method:"PATCH",
                    headers:{
                        "content-type":"application/json"
                    },
                    body:JSON.stringify({
                        name:name,
                        email:email
                    })
                });
                            if(!response.ok){
                             throw new Error("Failed to update data");
                            }
                            const data=await response.json();
                            console.log(data);
                            alert("Sucessfully update the data");
                }
                catch(error){
                     console.log(error.message);
                     setError(error.message);
                }finally{
                    setLoading(false);
                }
    }

    if(Loading) return <p>Laoding....</p>
    if(error) return <p>{error}</p>
  return (
    <div>
        <h2>Patch_Method</h2>

        <form onSubmit={handleSubmit}>
            <label>Name:
                <input type="text"
                placeholder='enter your name'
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

            <button type='submit'>Submit</button>
        </form>

    </div>
  )
}

export default Patch_Method;