import {useState} from 'react'
import Staff_1 from './Staff_1';
import Staff_2 from './Staff_2';
function Principal() {
    const [data,setData]=useState({
        name:"",
        City:"",
        Role:"",
        Compay:""

    });
  return (
    <div>
        <h2> School Principal</h2>
        <h2> Manage the data between Two Child to chilc communication...</h2>

        <Staff_1 data={data}/>
        <Staff_2 sendData={setData}/>
    </div>
  )
}

export default Principal;