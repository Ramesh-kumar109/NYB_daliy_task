import {useState,useEffect} from 'react'

function GetData() {

    const[UserData,setUserdata]=useState([]);
    const[error,setError]=useState(null);
    const[Loading,setLoading]=useState(true);

   useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")

             .then((response)=>{
                           if(!response.ok){
                            throw new Error("failed to fetch the data");
                           }
                     return response.json();
               })
               .then(data=>setUserdata(data))
               .catch((error)=>setError(error.message))
               .finally(()=>setLoading(false))
               },[]);

   if(Loading) return <p>Loading....</p>;
    if(error) return <p>{error}</p>;
  return (
    <div>
        <h2>GetData</h2>
       <ul style={{ listStyle: "none" }}>
            {UserData
            .map((user,index)=>(
               <li key={user.id}>{index+1}.{user.name}-{user.email}</li>
            ))}
        </ul>
    </div>
  )
}

export default GetData;