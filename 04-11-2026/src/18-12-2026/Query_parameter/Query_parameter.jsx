import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Query_parameter() {
   const [users,setUsers]=useState([]);
      useEffect(()=>{
           axios.get("https://jsonplaceholder.typicode.com/users",{
              params:{
                name:"Glenna Reichert",
                email:"Chaim_McDermott@dana.io"
              }
           })
          .then((response)=>{
              setUsers(response.data);
          })  
           .catch((error)=>{console.log(error.message)})      
      },[]);
    return (
      <div>
          <h2>Query_Parameter</h2>
          {users.map((user)=>(
            <div key={user.id}>
              <p>{user.name}-{user.email}</p>
            </div>
          ))}
      </div>
    )
  }

export default Query_parameter