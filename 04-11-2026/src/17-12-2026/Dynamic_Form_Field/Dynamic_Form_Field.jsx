import { useState } from 'react'

function Dynamic_Form_Field() {
    const [formData,setFormData]=useState([""]);
    
    // Add field

    const Addfield=()=>{
      setFormData([...formData,""]);
    }

    // remove field

    const removefield=(index)=>{
       const updateremove= formData.filter((_,i)=>i!==index);
       setFormData(updateremove);
    }

    // update inputfield

    const handleupdate=(index,value)=>{
        const updateform=[...formData];
        updateform[index]=value;
        setFormData(updateform);

    }

    const handlesubmit=(e)=>{
              e.preventDefault()
              console.log(formData);
              alert("Successfully complete");
    }
  return (
    <div>
        <h2>Dynmaic_Form_Field</h2>
        {formData.map((formData,index)=>(
            <div key={index}>
                <form onSubmit={handlesubmit}>
                    <input type="text"
                placeholder='Enter your name'
                value={formData}
                 onChange={(event)=>handleupdate(index,event.target.value)}
                />
                   <button onClick={()=>removefield(index)}>Remove field</button>
                 <br />               

                 <button onClick={Addfield}>Add field</button>

                 <button type="submit">submit</button>
                </form>

            </div>

        ))}

    </div>
  )
}

export default Dynamic_Form_Field