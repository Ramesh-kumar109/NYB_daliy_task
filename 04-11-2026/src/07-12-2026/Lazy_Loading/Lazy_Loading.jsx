import React, { Suspense } from 'react'

//syntax
    const Home=React.lazy(()=>import("./Home_page_Lazy_Load"));
    const About=React.lazy(()=>import("./About_page_lazy_load"));
function Lazy_Loading() {
    
  return (
    <div>
        <p>Lazy_Loading is Performame Optimization comcepts in react.
    it will reduce initial loading time and improve react application performance</p>
       <Suspense fallback={<h2>Loading....</h2>}>
        <Home/>
        <About/>
       </Suspense>
       
      
    </div>
  )
}

export default Lazy_Loading;
