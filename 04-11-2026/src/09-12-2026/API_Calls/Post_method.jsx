import { useState } from 'react'

function Post_method() {

    const [name,setname]=useState("");
    const [email,setEmail]=useState("");
    const[error,setError]=useState("");
    const[Loading,setLoading]=useState(false);

    const handle = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);
        try{
            const response= await fetch("https://jsonplaceholder.typicode.com/users",{
            method:"POST",
            headers:{
                "Content-type":"application/json"
            },
            body: JSON.stringify({
                name:name,
                email:email
            })
        });
        if(!response.ok){
           throw new Error("user Details sending Failed");
        }
        const data=await response.json();
        console.log(data);
        alert(" registration Successfully Done! ")
        }
        catch(error){
            console.log(error.message);
           setError(error.message)
        } finally {
            setLoading(false);
        }

    };
    if(Loading) return <p>Loading.....</p>
    if(error) return <p>{error}</p> 
  return (
    <div>
        <h2>Post_method</h2>
        <form onSubmit={handle}>
            <label>username:
                <input type="text"
                  name="name"
                  value={name}
                  placeholder='enter your name'
                  onChange={(e)=>{setname(e.target.value)}}
                />
            </label>
            <br />
            <br />

            <label>Email:
                <input type="email" 
                name="email"
                value={email}
                placeholder='Enter your email'
                onChange={(e)=>{setEmail(e.target.value)}}
                />
            </label>

            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Post_method