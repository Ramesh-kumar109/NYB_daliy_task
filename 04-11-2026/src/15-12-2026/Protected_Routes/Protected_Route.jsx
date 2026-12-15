
import { Navigate } from 'react-router-dom';

function Protected_Route({ children }) {
    const isLoggedIn= localStorage.getItem("login");
    if(!isLoggedIn){
        return <Navigate to="/login"/>
    } 
  return children;
}

export default Protected_Route;