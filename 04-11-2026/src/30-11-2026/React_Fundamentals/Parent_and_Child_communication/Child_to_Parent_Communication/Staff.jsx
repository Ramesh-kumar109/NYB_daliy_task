import Student_2 from './Student_2'
import {useState} from 'react';
function Staff() {
    const [data,setData]=useState({
        name:"",
        City:"",
        Department:"",
        Company:""
    });
    const Recevide=(data)=>{
        setData(data);
    }
  return (
    <div>
        <h2>Staff---child to parent Communication..</h2>
        <h2></h2>
        <h2>Name:{data.name}</h2>
        <h2>City:{data.City}</h2>
        <h2>Department:{data.Department}</h2>
        <h2>Company:{data.Company}</h2>
     
     <Student_2 sendData={Recevide}/>
    </div>
  )
}

export default Staff;