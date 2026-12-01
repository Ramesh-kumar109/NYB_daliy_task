import React,{useState} from 'react'

function Logical_And() {
    const [isLogged,setIslogged]=useState(false);

    const handle=()=>{setIslogged(true)}

  return (
    <div>
        <h2>Logical_And</h2>
        { isLogged && ( <p>You have new Notification!</p> ) }

    <button onClick={handle}>Show Notification</button>
    </div>
  )
}

export default Logical_And;
