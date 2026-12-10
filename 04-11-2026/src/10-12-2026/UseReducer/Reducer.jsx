import React, { useReducer } from 'react'


function reducer(state,action){
    switch(action.type){
     case "increment":
           return state+1;
     case "decrement":
           return state-1;
      case "reset":
            return 0;
        default :
            return state;     
    }

}

function Reducer() {
    const initialstate=0;
    const [state,dispatch]=useReducer(reducer,initialstate)
  return (
    <div>
        <h2>useReducer Method:</h2>
        <h2>state:{state}</h2>
       <button onClick={()=>{dispatch({type:"increment"})}}>Increament</button>
       <br />
       <br />
       <button onClick={()=>{dispatch({type:"decrement"})}} >Decrement</button>
       <br />
       <br />
       <button onClick={()=>{dispatch({type:"reset"})}}>Reset</button>
       

    </div>
  )
}

export default Reducer