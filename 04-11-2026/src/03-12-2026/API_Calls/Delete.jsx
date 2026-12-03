import { useState } from 'react'
function Delete() {
    const [data,setData]=useState([
        {id:1 ,name:"Ramesh kumar",Role:"Software Developer",Salari:"25K"},
        {id:2 ,name:"Sanjay kumar",Role:"Software Developer",Salari:"20K"},
        {id:3 ,name:"Yogesh",Role:"Software Developer",Salari:"30K"},
        {id:4 ,name:"Ramesh kumar",Role:"Software Engineering",Salari:"15K"}
    ]);
    const handle = async (id)=>{
           try{
            const response= await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
            method:"DELETE",            
           });
               // if incase error will came means
                if(!response.ok){
                    throw new Error ("Delete the data is failed");
                }
          
                
               setData((students)=>students.filter((student)=>student.id!==id));
           }
           catch(error){
            console.log("Error",error.message);
           }
    } 
  return (
    <div>
        <h2>Delete Method</h2>
        {data.map((student)=>(
            <div key={student.id}>
                <p>{student.name} — {student.Role} — {student.Salari}</p>

                <button onClick={() => handle(student.id)}>Delete records.</button>
            </div>
        ))}
    </div>
  )
}

export default Delete;