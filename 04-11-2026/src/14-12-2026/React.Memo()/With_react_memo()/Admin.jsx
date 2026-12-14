
import { useState } from 'react';
import Principal from './Principal';

function Admin() {
    const[count,setCount]=useState(0);
    const handleinc=()=>{setCount(count+1)};
    const handledec=()=>{setCount(count-1)};
    
  return (
    <div>
        <h2>Admin</h2>
        <h2>Count:{count}</h2>
        <button onClick={handleinc}>+</button>
        <br />
        <br />
        <button onClick={handledec}>-</button>

        <Principal name="Ramesh kumar" email="ramesh@12345.com" company="NYB-infotech" 
        role="Software Developer" />
    </div>
  )
}

export default Admin;