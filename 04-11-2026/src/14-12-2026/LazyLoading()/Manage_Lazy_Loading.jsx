import {lazy, Suspense, useState} from 'react'


const Home= lazy(()=>import("./Home"));
const About =lazy(()=>import("./About"));
const Contact= lazy(()=>import("./Contact"));
function Manage_Lazy_Loading() {
    const[page,setPage]=useState("home");
  return (
    <div>
        <h2>Manage_Lazy_Loading</h2>

        <button onClick={()=>setPage("home")}>Home</button>
        <br />
        <br />
        <button onClick={()=>setPage("about")}>About</button>
        <br />
        <br />
        <button onClick={()=>{setPage("contact")}}>Contact</button>

          <Suspense fallback={ <h2>Loading....</h2>}>

          {page === "home" && <Home/>}
          {page === "about" && <About/>}
          {page === "contact" && <Contact/>}
          </Suspense>
    </div>
  )
}

export default Manage_Lazy_Loading;