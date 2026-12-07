import { useParams } from 'react-router';

function Employees() {

    const {id}=useParams();

    const employees=[
        {id:101,name:"Ramesh",role:"React Developer"},
        {id:102,name:"sanjai",role:"Python Developer"},
        {id:103,name:"rahul" ,role:"Java Developer"}
    ];

    const employee=employees.find((item)=>item.id===Number(id));
  return (
    <div>
        {employee ? (
            <>
            <h2>Employees Details</h2>
        <h2>ID:{employee.id}</h2>
        <h2>Name:{employee.name}</h2>
        <h2>Role:{employee.role}</h2></>
        ):(
            <h2>Employee not found</h2>
        )}
    </div>
  )
}

export default Employees 