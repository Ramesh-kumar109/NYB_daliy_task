import axios from 'axios';
import {useState,useEffect} from 'react'

// query parameters are used to send  additional information to the backend API through the URL 




// Leanne Graham-Sincere@april.biz

// Ervin Howell-Shanna@melissa.tv

// Clementine Bauch-Nathan@yesenia.net

// Patricia Lebsack-Julianne.OConner@kory.org

// Chelsey Dietrich-Lucio_Hettinger@annie.ca

// Mrs. Dennis Schulist-Karley_Dach@jasper.info

// Kurtis Weissnat-Telly.Hoeger@billy.biz

// Nicholas Runolfsdottir V-Sherwood@rosamond.me

// Glenna Reichert-Chaim_McDermott@dana.io

// Clementina DuBuque-Rey.Padberg@karina.biz
function Query_Parameter() {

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

export default Query_Parameter;