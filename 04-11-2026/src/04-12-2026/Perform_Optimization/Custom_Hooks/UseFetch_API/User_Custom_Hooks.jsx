import React from 'react'
import useFetch_API from './useFetch_api';

function User_Custom_Hooks() {
    const{data,Loading}=useFetch_API("https://jsonplaceholder.typicode.com/users");
    if(Loading) return <p>Loading....</p>
    return (
    <div>
        <h2>User_custom_Hooks</h2>
        {data.map((data)=>(
            <div key={data.id}>
                <p>{data.name}</p>
            </div>
        ))}

    </div>
  )
}

export default User_Custom_Hooks;