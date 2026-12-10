import React, { useContext } from 'react'
import userContext from './Create_Context'

function Home_Access() {

  const user=useContext(userContext)
  return (
    <div>
      <h2>Home_Access</h2>
      <h2>User Details</h2>
      <h3>Name:{user.name}</h3>
      <h3>Role:{user.role}</h3>
      <h2>Company:{user.company}</h2>
    </div>
  )
}

export default Home_Access