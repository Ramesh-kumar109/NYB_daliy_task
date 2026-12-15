import React from 'react'
import { useNavigate } from 'react-router';

function Profile_Data_pages() {
    const navigate=useNavigate();
  return (
    <div>
        <h2>Profile_Data_pages</h2>
        <button onClick={()=>{navigate(-1)}}>Go to Login page</button>
        <br /><br />
    
     <button onClick={()=>{navigate("/User_page")}}>Go to user pages</button>
     <br />
      <button onClick={()=>{navigate(+1)}}>Go to userpage</button>

    </div>
  )
}

export default Profile_Data_pages;