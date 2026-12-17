import { useState } from 'react'

function User_Registration_form_Handling() {
    const[userData,setUserData]=useState({
        name:"",
        email:"",
        password:"",
        company:"",
        role:"",
        Address:""
    });

    // handle change
    const handlechange=(e)=>{
         setUserData({
            ...userData,
            [e.target.name]:[e.target.value]
         });
    };

    // handle submit

    const handleSubmit=(e)=>{
           e.preventDefault();
           alert("sucessfully completed");
           console.log(userData);
    }
  return (
    <div>
        <h2>User_Registration_form_Handling</h2>
        <form onSubmit={handleSubmit}>
          
         <label>Name:
             <input type="text"
          placeholder='Enter your name'
          value={userData.name}
          name="name"
          onChange={handlechange}
           />
         </label>
           <br /><br />

           <label>Email:
            <input type="email"
          placeholder='Enter your email'
          value={userData.email}
          name="email"
          onChange={handlechange}
           />
           </label>
           <br /><br />
           <label>Password:
            <input type="password"
          placeholder='Enter your password'
          value={userData.password}
          name="password"
          onChange={handlechange}
           />
           </label>
           <br /><br />
           <label>Company:
            <input type="text"
          placeholder='Enter your company'
          value={userData.company}
          name="company"
          onChange={handlechange}
           />
           </label>
           <br /><br />
           <label>Role:
            <input type="text"
          placeholder='Enter your role'
          value={userData.role}
          name="role"
          onChange={handlechange}
           />
           </label>
           <br /><br />
           <label>Address:
            <input type="text"
          placeholder='Enter your Address'
          value={userData.Address}
          name="Address"
          onChange={handlechange}
           />
           </label>
          <br /><br />
           <button type='submit'>Submit</button>
        </form>

    </div>
  )
}

export default User_Registration_form_Handling