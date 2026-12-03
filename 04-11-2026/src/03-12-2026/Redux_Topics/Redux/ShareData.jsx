
//step-5

import {useSelector,useDispatch} from "react-redux"
import{increment,decrement,reset} from "./Create_Reducer"
function ShareData() {

    const count =useSelector((state)=>state.counter.count);

    const dispatch=useDispatch();
  return (
    <div>
        <h2>ShareData</h2>

        <h2>count:{count}</h2>
        <button onClick={()=>{dispatch(increment())}}>+</button>
        <br />
        <br />
        <button onClick={()=>{dispatch(decrement())}}>-</button>
        <br />
        <br />
        <button onClick={()=>{dispatch(reset())}}>Reset</button>
    </div>
  );
}

export default ShareData;