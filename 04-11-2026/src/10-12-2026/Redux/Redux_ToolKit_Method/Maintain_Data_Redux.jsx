import{increment,decrement,reset} from "./Counterslice"
import { useDispatch, useSelector } from 'react-redux'
function Maintain_Data_Redux() {
const count=useSelector((state)=>state.counter.value);
const dispatch=useDispatch();
  return (
    <div>
        <h2>Maintain_Data_Redux</h2>
        <h2>Count:{count}</h2>

        <button onClick={() => dispatch(increment())}>Increment</button>
        <br /><br />
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <br /><br />
        <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  )
}

export default Maintain_Data_Redux;