import React from 'react'
import User_Access from './User_Access'
import Navbar from './Navbar'
import UserContext from './Create_UserContext'

function Data_Store() {
    const user={
        name:"Ramesh kumar A",
        email:"rameshkumar12345@gmail.com",
        role:"Software developer",
        company:"NYB- infotech Pvt"

    }
  return (
       <UserContext.Provider value={user}>
         <Navbar/>
         <User_Access/>
       </UserContext.Provider>
  )
}

export default Data_Store