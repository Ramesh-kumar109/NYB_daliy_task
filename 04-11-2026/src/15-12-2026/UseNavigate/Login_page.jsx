import { useNavigate } from 'react-router'

function Login_page() {
    const navigate= useNavigate();
  return (
    <div>
        <h2>Login_page</h2>
        <button onClick={()=>{navigate("/Profile_Data_pages")}}>Go to Profile page</button>
    </div>
  )
}

export default Login_page;