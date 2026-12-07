import React from 'react'
import { useNavigate } from 'react-router';

function Home() {

    const navigate=useNavigate();

  return (
    <div>
        <h2>Home Page</h2>
        <button onClick={()=>{navigate("./About")}}>Go to About Page</button>

    </div>
  )
}

export default Home