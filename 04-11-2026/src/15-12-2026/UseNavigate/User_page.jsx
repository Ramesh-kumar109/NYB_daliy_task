import { useNavigate } from 'react-router';

function User_page() {
    const navigate=useNavigate();
  return (
    <div>
        <h2>user_page</h2>
        <h2>Welcome to user_page</h2>
        <button onClick={()=>{navigate(-1)}}>Go to Profile pages</button>
    </div>
  )
}

export default User_page