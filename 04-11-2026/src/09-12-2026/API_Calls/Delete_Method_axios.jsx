import axios from 'axios';
import {useState,useEffect} from 'react'

function Delete_Method_axios() {
    const [users, setUser] = useState([]);

    // get API
 
    useEffect( ()=>{
        
          axios.get("https://jsonplaceholder.typicode.com/users")
         .then((response)=>{
            setUser(response.data);
            console.log(response.data);
         })
         .catch((error)=>console.log(error.message));
         
    },[]);

    // Delete API

    const  deleteuser= async(id)=>{
       try{
        await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
        setUser((prev)=>prev.filter((user)=>user.id!==id));
        console.log()
       }
       catch(error){
             console.log("Delete Failed:",error)
       }
    };

  return (
    <div>
        <h2>Delete_Method_axios</h2>

        {users.map((user)=>(
            <div key={user.id}>
                <p>{user.name}-{user.email}</p>

                <button onClick={() => deleteuser(user.id)}>Delete</button>
            </div>
        ))}
    </div>
  )
}

export default Delete_Method_axios;