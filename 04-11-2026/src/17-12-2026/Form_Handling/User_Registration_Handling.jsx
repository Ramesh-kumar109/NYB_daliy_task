import { useState } from 'react'

function User_Registration_Handling() {
    const [formData,setFormData]=useState({
        name:"",
        userName:"",
        email:"",
        password:"",
        Address:"",
        company:"",
        role:""
    });

    const handleonChange =(e)=>{
        setFormData({
        
           ...formData,[e.target.name]:[e.target.value]
        });
    }

    const handlesubmit=(event)=>{
            event.preventDefault();
            alert("successfully form submitted");
            console.log( formData);
    }

  return (
    <div>
        <h2>User_Registration_Handling</h2>
        <form onSubmit={handlesubmit}>

            <label>Name: <input type="text"
                 placeholder='Enter your name'
                 name="name"
                 value={formData.name}
                 onChange={handleonChange}
            /></label>

            <br /><br />
            
            <label> Username: <input type="text" 
             placeholder='Enter your username'
             value={formData.userName}
             name="userName"
             onChange={handleonChange}
             /></label>

             <br /><br />
            
            <label>Email: <input type="email"
            placeholder='Enter your email'
            value={formData.email}
            name="email"
            onChange={handleonChange}
             /></label>
             <br /><br />
            
            <label>Password: <input type="password"
            placeholder='Enter your password'
            name="password"
            value={formData.password}
            onChange={handleonChange}
            /></label>
            <br /><br />
            <label>Company:  <input type="text"
            placeholder='Enter your company name'
            value={formData.company}
            name="company"
            onChange={handleonChange}
            /></label>
            <br /><br />
            <label>Role: <input type="text"
            placeholder='Enter your Role'
            value={formData.role}
            name="role"
            onChange={handleonChange}
            /></label>

            <br /><br />

            <label>Address: <input type="text" 
            placeholder='Enter your address'
            name="Address"
            value={formData.Address}
            onChange={handleonChange}
            /></label>
             <br /><br />
         <button type="submit">Submit</button>
           
        </form>
    </div>
  )
}

export default User_Registration_Handling