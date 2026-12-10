import React, { useReducer } from 'react'

function Reducer(state,action){
    switch(action.type){
        case "Increment":
            return state +1;
        case "Decrement":
            return state -1;
        case "Reset":
            return 0
          default:
             return state;        
    }
}



function UseReducer() {
      const initialstate=0;
    const [state,dispatch]=useReducer(Reducer,initialstate);
  return (
    <div>
        <h2>UseReducer</h2>

         <h2>Count:{state}</h2>
        <button onClick={()=>{dispatch({type:"Increment"})}}>Increment</button>
        <br />
        <br />
        <button onClick={()=>{dispatch({type:"Decrement"})}}>Decrement</button>
        <br />
        <br />
        <button onClick={()=>{dispatch({type:"Reset"})}}>Rest</button>
    </div>
  )
}

export default UseReducer;