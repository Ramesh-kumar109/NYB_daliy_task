import React,{useState} from 'react'

function Controlled_Components() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");

    const HandleForm=(e)=>{
         e.preventDefault();
         console.log("name:"+name);
         console.log("email:"+email);

    }
    const handlename=(e)=>{setName(e.target.value)};
    const handleemail=(e)=>{setEmail(e.target.value)};

  return (
    <div>
        <h2>Controlled_Components</h2>
         
         <form onSubmit={HandleForm}>
            <h2>Name:{name}</h2>
            <h2>email:{email}</h2>

            <input type="text" 
                 placeholder='Enter your name'
                        name="name" 
                             value={name}
                                 onChange={handlename}/>
                                 <br />
                                 <br />
             <input type="email"
                placeholder='Enter your mail' 
                       name="email" 
                         value={email}
                          onChange={handleemail}/>

                          <button type="submit">submit</button>                    
         </form>

    </div>
  )
}

export default Controlled_Components;