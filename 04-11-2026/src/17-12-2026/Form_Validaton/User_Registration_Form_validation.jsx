import { useState } from 'react'

function User_Registration_Form_validation() {

    const [userData,setUserData]=useState({
        name:"",
        email:"",
        password:"",
        contact:"",
        company:"",
        role:"",
        Address:""
    });
    const [error, setError] = useState({});

    const handleChange = (e) => {
          const{name,value}=e.target
          setUserData({
            ...userData,
            [name]:value
          });  
    }

    // form validation

    const validation=(e)=>{
        e.preventDefault();
        const newErrors = {};
        // name Required process
        if (!userData.name.trim()) {
          newErrors.name = "Name is required.";
        } else if (userData.name.trim().length < 3) {
          newErrors.name = "Name must be at least 3 characters.";
        }
      // email required process

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
           newErrors.email = "Please provide a valid email address.";
      }

      // password
       if (userData.password.length < 8) {
         newErrors.password = "Password must be at least 8 characters.";
       }

       // Contact check 
     if (!/^[0-9]{10}$/.test(userData.contact)) {
           newErrors.contact = "Contact must contain exactly 10 digits.";
     }
 
     // company

     if (!userData.company.trim()) {
        newErrors.company = "Company name is required.";
     }
     // role

     if (!userData.role.trim()) {
        newErrors.role = "Role is required.";
     }

     if (!userData.Address.trim()) {
        newErrors.Address = "Address is required.";
     }

        setError(newErrors)
       if(Object.keys(newErrors).length===0){
        alert("sucessfully submitted");
        console.log(userData);

    };

    }
  return (
    <div>
        <h2>User_Registration_Form_validation</h2>

        <form onSubmit={validation}>
            <label>Name:
                <input type="text"
                placeholder='Enter your name'
                value={userData.name}
                name="name"
              onChange={handleChange}
                />
            </label>
            {error.name}
            <br /><br />

            <label>Email:
                <input type="email"
                placeholder='Enter your email'
                value={userData.email}
                name="email"
                onChange={handleChange}
                />
            </label>
             {error.email}
            <br /><br />

            <label>Password:
                <input type="password"
                placeholder='Enter your password'
                value={userData.password}
                name="password"
                onChange={handleChange}
                />
            </label>
            {error.password}
            <br /><br />

            <label>Company:
                <input type="text"
                placeholder='Enter your company'
                value={userData.company}
                name="company"
                onChange={handleChange}
                />
             </label>
                {error.company}
            <br /><br />

            <label>Role:
                <input type="text"
                placeholder='Enter your role'
                value={userData.role}
                name="role"
                onChange={handleChange}
                />
            </label>
          {error.Role}
            <br /><br />

            <label>Contact:
                <input type="text"
                placeholder='Enter your Contact'
                value={userData.contact}
                name="contact"
                onChange={handleChange}
                />
            </label>
            {error.contact}
           <br /><br />
                  
                  <label>Address:
                <input type="text"
                placeholder='Enter your Address'
                value={userData.Address}
                name="Address"
                onChange={handleChange}
                />
            </label>
            {error.Address}
              <br /><br />
            <button type="submit">Submit</button>
        </form>

    </div>
  )
}

export default User_Registration_Form_validation;