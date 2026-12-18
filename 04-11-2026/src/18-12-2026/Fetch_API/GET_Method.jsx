import{ useEffect, useState } from 'react'

function GET_Method() {
    const [user,setUser]=useState([]);
    const [Loading,setLoading]=useState(true);

    useEffect(()=>{
      fetch("https://jsonplaceholder.typicode.com/users")
      .then(response=> response.json())
      .then((data)=>{
        console.log(data);
        setUser(data)
      })
      .catch(error=>console.log(error))
      .finally(()=>setLoading(false));
    },[]);
    if(Loading) return <h2>Loading....</h2>
  return (
    <div>
        <h2>GET_Method</h2>
        {user.map((user)=>(
            <div key={user.id}>
                <p>{user.name}--{user.email}</p>
            </div>
        ))}

    </div>
  );
}
export default GET_Method;