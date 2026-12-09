import { useState, useEffect } from 'react'

function Get_Method() {
const [user, setUser] = useState([]);
const [error, setError] = useState("");
const [loading, setLoading] = useState(true);


useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
     .then((response) => {
       if (!response.ok) throw new Error("Failed to fetch users");
       return response.json();
     })
     .then((data) => setUser(data))
     .catch((error) => setError(error.message))
     .finally(() => setLoading(false));

},[]);

if (loading) return <p>Loading....</p>
if (error) return <p>{error}</p>
  
  return (
    <div>
        <h2>Get_Method</h2>
        {user.map((user, index) => (
            <div key={user.id} >
          <p>{index + 1}-{user.name}-{user.email}</p>
            </div>
        ))}
    </div>
  )
}

export default Get_Method