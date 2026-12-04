import React from 'react'

function Child_Without_Reactmemo({name}) {
console.log("child rendering");
  return (
    <div>
      <h2>Child_Without_Reactmemo</h2>
      <h2>Hello {name}</h2>
    </div>
  )
}

export default Child_Without_Reactmemo;