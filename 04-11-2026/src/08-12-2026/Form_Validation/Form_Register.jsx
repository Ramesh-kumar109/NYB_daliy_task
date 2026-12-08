import React,{useState} from 'react'

function Form_Register() {
    const [Formdata,setFormdata]=useState({
        name:"",
        email:"",
        mobile:"",
        password:""
    });
    const [error,setError]=useState({});

    //handle input changes

    const handleChange=(e)=>{
        const{name,value}=e.target;
        setFormdata({
            ...Formdata,
            [name]:value
        });
    }


    // form validation
    const validation=()=>{
        let newErrors={}
        if(!Formdata.name.trim()){
            newErrors.name="Name is required";
        }
           
        if(!Formdata.email.trim()){
            newErrors.email="Email id required"
        }else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Formdata.email.trim())){
            newErrors.email= " Invalid Email "
        }
    
        if(!/^[0-9]{10}$/.test(Formdata.mobile)){
            newErrors.mobile="Enter the valid 10 digits"
        }

        if(Formdata.password.length <8){
             newErrors.password="password must contain more than 8 characters."
        }

        return newErrors;
    }

        // handle submitting 

        const handleSubmit= (e)=>{
              e.preventDefault();
           
              const validationError=validation();
              setError(validationError);
              if(Object.keys(validationError).length===0){
              
              console.log("Form datas ",Formdata);
              alert("Successfully Registration");
              }
        }

  return (
    <div>
        <h1>Form_Register</h1>
        <h2>Form validation</h2>

        <form onSubmit={handleSubmit}>
            
            <input type="text"
                placeholder='Enter your name'
                  name="name"
                  value={Formdata.name}
                   onChange={handleChange}
                />

                <p>{error.name}</p>

                <input type="email"
                    placeholder='Enter your email'
                      name="email"
                      value={Formdata.email}
                      onChange={handleChange}               
                />
                <p>{error.email}</p>

                <input type="mobile"
                  placeholder='Enter your mobile number'
                   name="mobile"
                   value={Formdata.mobile}
                   onChange={handleChange} 
                />
                <p>{error.mobile}</p>

                <input type="password"
                    name="password"
                    value={Formdata.password}
                    placeholder='Enter your password'
                    onChange={handleChange}
                 />
                 <p>{error.password}</p>

                 <button type="submit">Register</button>

        </form>
    </div>
  )
}

export default Form_Register