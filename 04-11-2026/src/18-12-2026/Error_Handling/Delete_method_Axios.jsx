import axios from 'axios';
import { useEffect, useState } from 'react'

function Delete_method_Axios() {
    const[user,setUser]=useState([]);
    const[error,setError]=useState("");
    const[loading,setLoading]=useState(false);

    // first we need get user data 

    useEffect(()=>{
        const fetchUsers = async () => {
            setLoading(true);
            setError("");

            try{
                const response= await axios.get("https://jsonplaceholder.typicode.com/users");
                console.log(response.data)
                setUser(response.data);
            }catch(error){
              console.log(error.message);
              setError(error.message);
            }finally{
                setLoading(false);
            }
        };

        fetchUsers();
    },[]);
   // removing the user
    const deleteuser= async(id)=>{
        setLoading(true);
        setError("");
        try{
            const response=await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
            console.log(response.data);
            setUser((users)=>users.filter((user)=>user.id!==id));
        
        }
        catch(error){
            console.log(error.message);
             setError(error.message);
        }finally{
            setLoading(false);
        }
    }

    if(loading)return <p>Loading...</p>
    if(error) return <p>Erro:{error}</p>
  return (
    <div>
        <h2>Delete_method_Axios</h2>
        {user.map((user,index)=>(
             <div key={index}>
                <p>{user.name}-{user.email}-{user.contact}--{user.role}-{user.department}</p>

                <button onClick={()=>deleteuser(user.id)}>Remove data</button>
             </div>
        ))}
    </div>
  )
}

export default Delete_method_Axios