
import { Link, Route, Routes } from "react-router-dom";

function Home() {
  return <h2>Hello welcome to home pages...</h2>;
}

function About() {
  return <h2>Welcome to About pages</h2>;
}

function Contact() {
  return <h2>Welcome to Contact pages</h2>;
}

function Link_Paegs() {
  return (
    <div>
      <h2>Link_Paegs</h2>

      <nav>
        <Link to="/Link_Paegs/">Home</Link>{" | "}
        <Link to="/Link_Paegs/About">About</Link>{" | "}
        <Link to="/Link_Paegs/Contact">Contact</Link>
      </nav>

      <Routes>
        <Route index element={<Home />} />
        <Route path="About" element={<About />} />
        <Route path="Contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default Link_Paegs;
