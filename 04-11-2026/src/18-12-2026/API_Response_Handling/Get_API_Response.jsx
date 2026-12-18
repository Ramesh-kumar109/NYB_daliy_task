import{ useState,useEffect } from 'react'

function Get_API_Response() {

    const[user,setUser]=useState([]);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState("");

    useEffect(  ()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>{
            if(!response.ok){
                throw new Error(`HTTP Error:${response.status}`);
            }return response.json();
        })
        .then((data)=>{
            console.log(data);
            setUser(data);
        })
        .catch((error)=>{
            console.log(error.message)
            setError(error.message);
        })
        .finally(()=>{
            setLoading(false);
        })
    },[]);

    if(loading) return <p>Loading...</p>
    if(error) return <p>Erro:{error}</p>
    if(user.length===0){
        <p>No user found</p>
    }
  return (
    <div>
        <h2>Get_API_Response</h2>
        {user.map((user,index)=>(
            <div key={index}>
                <p> {user.id}--{user.name}--{user.email}--{user.phone}</p>
            </div>
        ))}
    </div>
  )
}

export default Get_API_Response