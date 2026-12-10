import { useContext } from 'react'
import UserContext from './Create_UserContext'

function Navbar() {
    const user= useContext(UserContext)
  return (
    <div>
        <h2>Navbar</h2>
        <p>Name:{user.name} {" "}
           Email:{user.mail}{" "}
           Role:{user.role}{" "}
           Company:{user.company} 
        </p>
    </div>
  )
}

export default Navbar;