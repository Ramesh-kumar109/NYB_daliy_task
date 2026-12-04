import React from 'react'



// Syntax  for React.memo
// const variable= React.memo(({props})=>{
//     //code
// }) 

const Child_With_memo=React.memo(function Child_With_Reactmemo({name}) {
    console.log("Child rendering");
  return (
    <div>
        <h2>Child_With_Reactmemo</h2>
        <h2>Hello{name}</h2>
    </div>
  );
});
export default Child_With_memo;


