import React,{useState} from 'react'

function Student_Grade() {

    const [role,setRole]=useState("");
    let content;
  switch(role){
    case "Admin":
        content =<h2>Admin Dashboard</h2>
        break;
    case "Principal":
        content= <h2>Principal Dashboard</h2>
        break;
    case "Staff": 
        content=<h2>Staff Dashboard</h2>
        break;
    case"Student":
      content= <h2>Student Dashboard</h2>
      break;
    default:
        content =<h2>Invalid searching...</h2>           
  }

  return(
    <div>

        <button onClick={()=>{setRole("Admin")}}>Admin Login</button>
            <br />

          <button onClick={()=>{setRole("Principal")}}>Principla Login</button>

          <br />
          <button onClick={()=>{setRole("Staff")}}>Staff Login</button>

          <br />

          <button onClick={() => setRole("Student")}>Student Login</button>
        {content}
    </div>
  )
}


export default Student_Grade;