import React, { useContext } from 'react'
import UserContext from './Create_UserContext';

function User_Access() {

    const user=useContext(UserContext)
  return (
    <div>
        <h2>User_Access</h2>
        <p>Name:{user.name}{" "}
           Email:{user.mail}{" "}
           Role:{user.role}{" "}
           Company:{user.company} 
        </p>
    </div>
  )
}

export default User_Access;