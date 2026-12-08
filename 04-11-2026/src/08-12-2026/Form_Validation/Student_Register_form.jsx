import {useState} from 'react'

function Student_Register_form() {
    const [studentdata,setStudentdata]=useState({
        name:"",
        email:"",
        password:"",
        mobile:"",
        address:""

    });

    const [error,setError]=useState({});


    // handleChange

    const handleChange = (e)=>{
             const{name,value}=e.target
            setStudentdata({
                
                ...studentdata,
                [name]:value
            });
        }

            // handle validation
            const validation=()=>{
                const newErrors = {};
                   
                // checking name
                if(!studentdata.name.trim()){
                    newErrors.name="name required";
                }else if(studentdata.name.length<3){
                    newErrors.name="invalid name "
                }
               // checking Email for student
                if(!studentdata.email.trim()){
                     newErrors.email="Email required";
                }else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentdata.email)){
                     newErrors.email="Please provide a valid email address";
                }
                  
                // checking password
                 if(studentdata.password.length<8){
                  newErrors.password="Password must be at least 8 characters";
                }
                 // Checking mobile

                 if(!/^[0-9]{10}$/.test(studentdata.mobile)){
                     newErrors.mobile="Enter a valid 10-digit phone number";
                 }
                 
                 return newErrors;
            }

            const handlesubmit = (e)=>{
               e.preventDefault();
               const result=validation();
                setError(result);
               if(Object.keys(result).length===0){
                    console.log(studentdata);
                    alert("successfully student details registration")
               }
                
            }
    
  return (
    <div>
        <h2>Student_Register_form</h2>

        <h2>Form validation</h2>

        <form onSubmit={handlesubmit}>

            <label>name:
                 <input type="text"
                  name="name"
                  value={studentdata.name}
                  placeholder='Enter your name'
                  onChange={handleChange}
                  />
            </label>
            <p>{error.name}</p>

            <label>Email:
                <input type="email" 
                 name="email"
                 placeholder='Enter your email'
                 value={studentdata.email}
                 onChange={handleChange}
                />
            </label>

            <p>{error.email}</p>


            <label>Password:
                <input type="password"
                 name="password"
                 value={studentdata.password}
                 placeholder='enter your password'
                 onChange={handleChange}
                />
            </label>

            <p>{error.password}</p>



            <label>Mobile Phone:
                <input type="tel"
                inputMode="numeric"
                name="mobile"
                value={studentdata.mobile}
                onChange={handleChange}
                placeholder='Enter your Pho number'
                />
            </label>

            <p>{error.Mobile}</p>

            <label>Address:
                <input type="text"
                name="address"
                value={studentdata.address}
                placeholder='enter your address'
                onChange={handleChange}
                rows="5"
                cols="6"
                />
            </label>

            <p>{error.address}</p>
            <button type="submit">Register</button>

        </form>
    </div>
  );
}

export default Student_Register_form