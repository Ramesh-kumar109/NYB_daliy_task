import { useState } from 'react'

function Registration_Form() {
    const[Formdata,setFormdata]=useState({
        name:"",
        email:"",
        password:"",
        address:"",
        company:"",
        role:"",
        experience:""
    });

    const handleSubmit= (e)=>{
            e.preventDefault();
            console.log("Form Datas:",Formdata);
            alert("Registration successfully!");
    }

    const handle=(e)=>{
            setFormdata({
                ...Formdata,
                [e.target.name]:e.target.value
            });
    }

  return (
    <div>
        <h2>Registration_Form</h2>

        <h2>Form handling </h2>

        <form onSubmit={handleSubmit}>

            <input type="text"
            placeholder='Enter your name'
            name="name"
            value={Formdata.name}
            onChange={handle}
             />

             <br />
             <br />

              <input type="email"
            placeholder='Enter your email'
            name="email"
            value={Formdata.email}
            onChange={handle}
             />

             <br />
             <br />

              <input type="password"
            placeholder='Enter your password'
            name="password"
            value={Formdata.password}
            onChange={handle}
             />

             <br />
             <br />

              <input type="text"
            placeholder='Enter your address'
            name="address"
            value={Formdata.address}
            onChange={handle}
             />

             <br />
             <br />

              <input type="text"
            placeholder='Enter your company'
            name="company"
            value={Formdata.company}
            onChange={handle}
             />

             <br />
             <br />

              <input type="text"
            placeholder='Enter your role'
            name="role"
            value={Formdata.role}
            onChange={handle}
             />

             <br />
             <br />
             <input type="text"
            placeholder='Enter your Experience'
            name="experience"
            value={Formdata.experience}
            onChange={handle}
             />

             <br />
             <br />

             <button type="submit">Register</button>
        </form>
    </div>
  )
}

export default Registration_Form