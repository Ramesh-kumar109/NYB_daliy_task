import React from 'react'

function Jsx_Button() {
    const handle=()=>{
        console.log("Button was Click");
    }
  return (
    <div>
        <h2>Jsx_Button</h2>
        <button onClick={handle}>Button</button>


    </div>
  )
}

export default Jsx_Button;