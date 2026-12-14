import { lazy, Suspense, useState } from 'react'


const Home= lazy(()=>import("./Home_page"));
const About= lazy(()=>import("./About_page"));
const Contact =lazy(()=>import("./Contact_page"));
function Manage_Data_Code_Splitting() {

    const [page,setPage]=useState("home");
  return (
    <div>
        <h2>Manage_Data_Code_Splitting</h2>


        <button onClick={()=>setPage("Home_page")}>Home</button>
        <br />
        <button onClick={()=>setPage("About_page")}>About</button>
        <br />
        <button onClick={()=>setPage("Contact_page")}>Contact</button>
        <Suspense fallback={<h2> Loading....</h2>}>
          
          {page ==="Home_page" && <Home/>}
          {page ==="About_page" && <About/>}
          {page ==="Contact_page" && <Contact/>}

        </Suspense>
    </div>
  )
}

export default Manage_Data_Code_Splitting;