import { useReducer } from 'react'

const initialvalue = 0;

function Reducer(state, action) {
    switch(action.type){
        case "Increment":
            return state+1;
        case "Decrement":
            return state-1;
        case "Reset":
            return initialvalue; 
         default:
            return state;         
  }
}

function UseReducer() {
    const [count,dispatch]=useReducer(Reducer,initialvalue);
    console.log(count,);    
  return (
    <div>
        <h2>UseReducer</h2>
        <h2>count:{count}</h2>

        <button onClick={()=>{dispatch({type:"Increment"})}}>+</button>
        <br />
        <br />
          <button onClick={()=>{dispatch({type:"Decrement"})}}>-</button>
        <br />
        <br />
        <button onClick={()=>{dispatch({type:"Reset"})}}>Reset</button>
    </div>
  )
}

export default UseReducer;