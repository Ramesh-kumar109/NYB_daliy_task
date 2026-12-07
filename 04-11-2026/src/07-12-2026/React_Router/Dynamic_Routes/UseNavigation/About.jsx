import { useNavigate } from 'react-router';

function About() {
    const navigate= useNavigate();
  return (
    <div>
        <h2>About</h2>
        <button onClick={()=>navigate(-1)}> &lt;--</button>
        <br />
        <button onClick={() => navigate(1)}>--&gt;</button>
        <br />
        <button onClick={()=>navigate("/Contact")}>Go to contact page</button>
    </div>
  )
}

export default About;