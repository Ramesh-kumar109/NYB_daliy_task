
import { Link } from 'react-router';


function Error_Page() {
    
    
  return (
    <div>
        <h2>Page 404 notFound try agian later</h2>
          <p> sorry your page your looking  for does not exist</p>
         <Link to="/"> Go to HOME Page</Link>
    </div>
  )
}

export default Error_Page;