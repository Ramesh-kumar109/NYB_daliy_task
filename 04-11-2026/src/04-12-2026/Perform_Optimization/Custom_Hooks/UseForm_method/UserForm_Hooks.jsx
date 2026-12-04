import React from 'react'
import useForm from './useForm'

function UserForm_Hooks() {
    const {data,handleSubmit,handleChanges}=useForm({
             username:"",
             email:"",
             password:"",
             company:"",
             role:""
    });

  return (
    <div>
        

        <form onSubmit={handleSubmit}>
            
            <input type="text"
        placeholder='Enter your username'
        name="username"
        value={data.username}
        onChange={handleChanges}
        required
         />
         <br />
         <br />

         <input type="email"
        placeholder='Enter your email'
        name="email"
        value={data.email}
        onChange={handleChanges}
        required
         />

          <br />
          <br />

        <input type="password"
        placeholder='Enter your password'
        name="password"
        value={data.password}
        onChange={handleChanges}
        required
         />
         <br /><br />
         <input type="text"
        placeholder='Enter your Company'
        name="company"
        value={data.company}
        onChange={handleChanges}
        required
         />
         <br />
         <br />
         <input type="text"
        placeholder='Enter your role'
        name="role"
        value={data.role}
        onChange={handleChanges}
        required
         />

         <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default UserForm_Hooks;