import axios from 'axios';
import { useEffect, useState } from 'react'

function Get_method_axios() {
    const[user,setUser]=useState([]);
    const [error,setError]=useState("");
    const[loading,setLoading]=useState(true);

     // using axios library method
            useEffect(()=>{
                const fetchUsers = async () => {
                    try {
                        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
                        setUser(response.data);
                    } catch (error) {
                        setError(error.message || "Failed to fetch the data");
                    } finally {
                        setLoading(false);
                    }
                };

                fetchUsers();
            },[]);
             
            if(loading) return <p>Loading...</p>
            if(error) return <p>{error}</p>
  return (
    <div>
        <h2>Get_method_axios</h2>
         {user.map((user,index)=>(
            <div key={index} >
                <p>{user.name}-{user.email}-{user.phone}</p>
            </div>
         ))}
    </div>
  )
}

export default Get_method_axios