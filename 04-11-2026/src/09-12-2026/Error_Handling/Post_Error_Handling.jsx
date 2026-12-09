import axios from 'axios';
import {useState} from 'react'

function Post_Error_Handling() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[message,setMessage]=useState("");
    const[Loading,setLoading]=useState(false);

    const handle= async(e)=>{
             e.preventDefault();
             setMessage("");
             setLoading(true);

             try{
                const response= await axios.post("https://jsonplaceholder.typicode.com/users",{
                    name:name,
                    email:email                   
                });
                setMessage("User succesfully added");
                console.log(response.data);
             }catch(error){
                if(error.response){
                    // server with an respond error
                    setMessage("server error"+ error.response.status);
                }else if(error.request){
                         setMessage("Network error please try again.");
                }else{
                    setMessage("Something went wrong.");
                }
             }finally{
                setLoading(false);
            }
    };

    if(Loading) return <p>Loading....</p>
    if(message) return <p>{message}</p>
  return (
    <div>
        <h2>Post_Error_Handling</h2>

        <form onSubmit={handle}>
           <label>Name:
             <input type="text"
             value={name}
             placeholder='Enter your name'
             onChange={(e)=>{setName(e.target.value)}}
            />
           </label>
           <br /><br />

           <label>Email:
             <input type="email"
             value={email}
             placeholder='Enter your email'
             onChange={(e)=>{setEmail(e.target.value)}}
            />
            <br /><br />
            <button type='submit'>Submit</button>
           </label>
        </form>
    </div>
  )
}

export default Post_Error_Handling