import React from 'react'

function Staff_2(props) {
    const handle=()=>{
        props.sendData({
        name:"Sanjai kumar",
        City:"Salem",
        Role:"Developing Team",
        Company:"TCS"

        })
    }
  return (
    <div>
        <h2>Staff_2</h2>

        <button onClick={handle}>Click me</button>
    </div>
  );
}

export default Staff_2;