import React, { useRef } from 'react'

function Uncontrolled_Components() {
    const inputnameRef=useRef(null);
    const inputemailRef= useRef(null);
    
    // Access form the Dom element throw form Current .values
    const hanldesubmit= (e)=>{
         e.preventDefault();
         console.log( "Name:",inputnameRef.current.value);
         console.log("Email:",inputemailRef.current.value);
         
    }
  return (
    <div>
        <h2>Uncontrolled_Components</h2>
        <form onSubmit={hanldesubmit}>
             <label>Name:
                <input type="text"
                ref={inputnameRef}
                placeholder='Enter your name'              
                />
                 </label>

                 <br />
                 <br />
                 <label>Email:
                    <input type="email"
                    ref={inputemailRef}
                    placeholder='Enter your email'
                    />
                 </label>
                 <br /><br />

                 <button type='submit'>Submit</button>

        </form>

    </div>
  )
}

export default Uncontrolled_Components;