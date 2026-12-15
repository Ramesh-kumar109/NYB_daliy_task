import { useNavigate } from 'react-router'

function Page_Login() {
   const navigate=useNavigate();
   const handle=()=>{
    localStorage.setItem("login", "true");
      navigate("/Dashboard");
   }
  return (
    <div>
        <h2>Page_Login</h2>
        <button onClick={handle}>Login</button>
    </div>
  )
}

export default Page_Login;