import axios from 'axios';
import { useState } from 'react'

function Post_method_axios() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[error,setError]=useState("");
    const[Loading,setLoading]=useState(false);

    // axios using  post method

    const handle= async (e)=>{
               e.preventDefault();

               setLoading(true);
               setError("")
               try{
                const response= await axios.post("https://jsonplaceholder.typicode.com/users",{
                     name:name,
                     email:email
                });
                console.log(response.data);
               }catch(error){
                console.log(error.message);
                setError(error.message);
               }finally{
                setLoading(false);
               }
    }
    if(Loading) return <p>Loading....</p>
    if(error) return <p>Error:{error}</p>
  return (
    <div>
        <h1>Post_method_axios</h1>

        <form onSubmit={handle}>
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
                placeholder='enter your email'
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

export default Post_method_axios;