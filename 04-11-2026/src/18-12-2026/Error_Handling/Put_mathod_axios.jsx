import axios from 'axios';
import{ useState } from 'react'

function Put_mathod_axios() {

    const [name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[error,setError]=useState("");
    const[Loading,setLoading]=useState(false);
 
     const handle= async (e)=>{
                 e.preventDefault();
                 setLoading(true);
                 setError("");

            try{
                const response= await axios.put("https://jsonplaceholder.typicode.com/users/1",{
                    name:name,
                    email:email
                })
                console.log(response.data);
                alert("successfully update data");

            }catch(error){
                console.log(error.message||"Failed to update the data");
                setError(error.message);
            }finally{
                setLoading(false);
            }     
     }

     if(Loading) return <p>Loading...</p>
     if(error) return <p>Error:{error}</p>
  return (
    <div>
        <h2>Put_mathod_axios</h2>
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
                placeholder='Enter your email'
                value={email}
                onChange={(e)=>{setEmail(e.target.value)}}
                />
            </label>

            <br /><br />

            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Put_mathod_axios;