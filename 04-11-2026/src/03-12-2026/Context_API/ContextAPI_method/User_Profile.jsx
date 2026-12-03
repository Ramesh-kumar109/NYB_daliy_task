import React,{useContext} from 'react'
import User from './Create_Context';

function User_Profile() {

    const User_Details=useContext(User);
  return (
    <div>
        <h2>User_Profile</h2>
        <h2>Name:{User_Details.name}</h2>
        <h2>Email:{User_Details.Email}</h2>
        <h2>Company:{User_Details.Company}</h2>
    </div>
  )
}

export default User_Profile;