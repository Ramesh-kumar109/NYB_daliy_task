import { useState } from 'react'

function Dynamic_Form_Field_handling() {

    const[student,setStudent]=useState([""]);
 
   // add field

   const addfield=()=>{
    setStudent([...student,""]);
   }
   // remove field
   const removefield =(index)=>{
    const updateRemove=student.filter((_,i)=>i!==index);
    setStudent(updateRemove);
   }

   // update field

   const handlefield=(index,value)=>{
          const updatefield= [...student]
          updatefield[index]=value;
          setStudent(updatefield);
   }

   const handle=(e)=>{
       e.preventDefault();
       alert("Successfully submitted");
       console.log(student);
   }

  return (
    <div>
        <h2>Dynamic_Form_Field_handling</h2>

        <form onSubmit={handle}>
            {student.map((value,index)=>(
                <div key={index}>
                <input type="text"
                placeholder='Enter your name' 
                value={value}
                onChange={(e)=>handlefield(index,e.target.value)}
                />

                <button type="button" onClick={()=>removefield(index)}>RemoveField</button>
                </div>
            ))}
            <button type="button" onClick={addfield}>Add field</button>
            <button type="submit">submit</button>
        </form>
    </div>
  )
}

export default Dynamic_Form_Field_handling