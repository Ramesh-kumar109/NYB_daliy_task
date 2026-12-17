import React, { useState } from 'react'

function User_Registration_Validation() {

    const[formData,setFormData]=useState({ 
        name:"",
        username:"",
        email:"",
        password:"",
        contact:"",
        Company:"",
        Role:"",
        Address:"",
    });
     // handle change
    const handleChange=(e)=>{
        const{name,value}=e.target
           setFormData({
            ...formData,
            [name]:value
           });
    };

    const [error,setError]=useState({});

   // handlesubmit form validation
    const handleform=(e)=>{
        e.preventDefault();
      const newErrors={};
      // name required
        if(!formData.name.trim()){
             newErrors.name="Required name must be Enter";
        }else if(formData.name.length<3){
            newErrors.name="Name must be Atleast more the 3 words";
        };
       
        // nameusername

       if(!formData.username.trim()){
             newErrors.username("Required name must be Enter");
        }else if(!formData.username>3){
            newErrors.username="Name must be Atleast more the 3 words";
        };

        // email

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)){
            newErrors.email=" Enter email valid";
        }


        // password
        if(!formData.password>8){
             newErrors.password="Password must be More than 8 ";
        }

        // Contact number

        if(!/^[0-9]{10}$/.test(formData.contact)){
            newErrors.contact="Contact number must be valid";
        }

        // adrress
        if(!formData.Address.trim()){
            newErrors.address=" Address must be required";
        }
        //role
        if(!formData.Role.trim()){
            newErrors.Role="Role must Required";
        }
        setError(newErrors);

        if(Object.keys(newErrors).length===0){
            alert("sucessfully submited!");
            console.log(formData);
        }
 
    }

  return (
    <div>
        <h2>User_Registration_Validation</h2>
        <form onSubmit={handleform}>
            <label> Name: <input type="text"
            placeholder='Enter your name'
            value={formData.name}
            name="name"
            onChange={handleChange}
            /></label>
            {error.name}
            <br /><br />
            <label> Username: <input type="text"
            placeholder='Enter your username'
            value={formData.username}
            name="username"
            onChange={handleChange}
            /></label>
            {error.username}

            <br /><br />

            <label> Email: <input type="email"
            placeholder='Enter your email'
            value={formData.email}
            name="email"
            onChange={handleChange}
            /></label>
            {error.email}
            
            <br /><br />
            
            <label> Password: <input type="password"
            placeholder='Enter your password'
            value={formData.password}
            name="password"
            onChange={handleChange}
            /></label>
            {error.password}
            <br /><br />
            
            <label> contact: <input type="number"
            placeholder='Enter your Contact'
            value={formData.contact}
            name="contact"
            onChange={handleChange}
            /></label>
            {error.contact}
            <br /><br />

            <label> Company: <input type="text"
            placeholder='Enter your company'
            value={formData.Company}
            name="Company"
            onChange={handleChange}
            /></label>
            {error.Company}
            <br /><br />

            <label> Role: <input type="text"
            placeholder='Enter your role'
            value={formData.Role}
            name="Role"
            onChange={handleChange}
            /></label>
            {error.Role}

            <br /><br />

            <label> Address: <input type="text"
            placeholder='Enter your Address'
            value={formData.Address}
            name="Address"
            onChange={handleChange}
            /></label>
            {error.Address}
            
           <br /><br />
           <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default User_Registration_Validation