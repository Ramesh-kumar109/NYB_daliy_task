import React,{useState} from 'react'

function Dynamic_Field() {

    const[field,setField]=useState([""]);

    // adding new field

    const addfield=()=>{
        setField([...field,""]);
    }

    //handle input changes

    const handleChange=(index,value)=>{
       const updatedField=[...field];
       updatedField[index]=value;

       setField(updatedField);
    }

    //remove field

    const removefield=(index)=>{
          const updatedfield=field.filter(
            (_,i)=>i!==index
          );
          setField(updatedfield);
    }


    const handlesubmit=(e)=>{
               e.preventDefault();
               console.log(field);
    };

  return (
    <div>
        <form onSubmit={handlesubmit}>
        <h2>Dynamic_Field</h2>
         {field.map((field,index)=>(
            <div key={index}>

                <input type="text" 
                placeholder={`Enter value ${index+1}`}
                value={field}
                onChange={(e)=>handleChange(index,e.target.value)}
                />
                     

                     
                <button type="button" onClick={addfield}>ADD Field</button>
                <button  type="button"onClick={()=>removefield(index)}>Remove Field</button> 
                  
                  <br />
                  <br />
                
            </div>
         ))}
 <button type="submit">submit</button>
        </form>
       
    </div>
  )
}

export default Dynamic_Field