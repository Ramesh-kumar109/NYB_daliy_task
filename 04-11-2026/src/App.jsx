


// // // import { useState } from 'react'
// // // import API from "./assets/API/Curd"
// // // import Read from './assets/API/Read'
// // // import Update from './assets/API/Update'
// // // import Delete from "./assets/API/Delete"
// // // import SearchAPi from "./assets/Search and Fliter/SearchAPI"
// // // import ClientsideFliter from './assets/Search and Fliter/ClientsideFliter'
// // // import Sorting from './assets/Search and Fliter/Sorting'
// // // import DynamicRendering from './assets/Search and Fliter/DynamicRendering'
// // // import ContextApi from './05-11-2026/ContextApi'
// // // import UseProvider from './05-11-2026/UseProvider'

// // import { BrowserRouter, Routes, Route,Link } from "react-router-dom";
// // // import Home from "./assets/React_Router/Home";
// // // import About from "./assets/React_Router/About";
// // // import Contact from "./assets/React_Router/Contact";
// // // function App() {


// // //   return (
// // //     <>
// // //       <API />
// // //       <Read />
// // //       <Update />
// // //       <Delete/>
// // //       < SearchAPi/>
// // //       < ClientsideFliter/>
// // //       < Sorting/>
// // //       < DynamicRendering/>
// // //       < ContextApi/>
// // //       < UseProvider/>
// // //     </>
// // //   )
// // // }

// // // export default App

// // // function App() {
// // //   return (
// // //     <BrowserRouter>
// // //       <nav>
// // //         <Link to="./Home">Home</Link>|
// // //         <Link to="./About">About</Link>|
// // //         <Link to="./Contact">Contact</Link>|
// // //       </nav>
// // //       <Routes>
// // //         <Route path="/Home" element={<Home />} />
// // //         <Route path="/About" element={<About />} />
// // //         <Route path="/Contact" element={<Contact />} />
// // //       </Routes>
// // //     </BrowserRouter>
// // //   );
// // // }
// // // export default App;
// // // function App() {
// // //   return (
// // //     <BrowserRouter>
// // //       <nav>
// // //         <NavLink to="/Home" ClassName={({isActive})=>isActive?"active":""}>Home</NavLink>{" "}
// // //         <NavLink to="/About">About</NavLink>{" "}
// // //         <NavLink to="/Contact">Contact</NavLink>
// // //       </nav>
// // //       <Routes>
// // //         <Route path="/Home" element={<Home />} />
// // //         <Route path="/About" element={<About />} />
// // //         <Route path="/Contact" element={<Contact />} />
// // //       </Routes>
// // //     </BrowserRouter>
// // //   );
// // // }
// // // export default App;

// // // function App() {
// // //   return (
// // //     <BrowserRouter>
    
// // //       <Routes>
// // //         <Route path="/Student/:id/:name" element={<Student />} />
// // //       </Routes>
// // //     </BrowserRouter>
// // //   );
// // // }
// // // export default App;

// // // import Home from "./assets/05-11-2026/React_router/Home";
// // // import About from "./assets/05-11-2026/React_router/About";
// // // import Contact from "./assets/05-11-2026/React_router/Contact";

// // // function App(){
// // //   return(
// // //     <>
// // //         <BrowserRouter>
// // //         <Routes>
// // //            <Route path="/" element={<Navigate to="/Home" />} />
// // //           <Route path="/Home" element={<Home/>}/>
// // //           <Route path="/About" element={<About/>}/>
// // //           <Route path="/Contact" element={<Contact/>}/>
// // //         </Routes>
// // //         </BrowserRouter>
// // //     </>
// // //   );
// // // }
// // // export default App;

// // // import Student from "./assets/05-11-2026/React_router/Student";
// // // function App(){

// // //   return(
// // //     <>
// // //   <BrowserRouter>
// // //   <Link to="/Student/101/ramesh">Student 101</Link>
// // //   <br />
// // //   <Link to="/Student/102/Kumar">Student 102</Link>
// // //   <Routes>
// // //     <Route path="/Student/:id/:name" element={<Student />}/>
// // //   </Routes>
// // //   </BrowserRouter>
// // //     </>
// // //   );
// // // }
// // // export default App;

// // import Dashboard from "./assets/05-11-2026/React_router/Dashboard";
// // import Home from "./assets/05-11-2026/React_router/Home";
// // import Profile from "./assets/05-11-2026/React_router/Profile";
// // import Setting from "./assets/05-11-2026/React_router/Setting";
// // import Page_404 from "./assets/05-11-2026/React_router/Page_404";
// //  import Student from "./assets/05-11-2026/React_router/Student";

// // function App() {
// //   return (
// //       <BrowserRouter>
// //       <Link to="/">Go to home page</Link>
// //       <Routes>
// //         <Route path="/Dashboard" element={<Dashboard/>}/>
// //         <Route path="/Home" element={<Home/>}/>
// //         <Route path="/Profile" element={<Profile/>}/>
// //         <Route path="/Setting" element={<Setting/>}/>
// //         <Route path ="*" element={<Page_404/>}/>
// //         <Route path='/CreateSlice' element ={<CreateSlice/>}/>
// //         <Route path="/Student/:id/:name" element={<Student />}/>
// //         <Route/>

// //       </Routes>
// //       </BrowserRouter>
// //   )
// // }

// // export default App




// // import React from 'react'



// // // function App() {
// // //   const name ={ name: "Kumar" }

// // // function Child({username}) {
// // //   return (
// // //     <div>
// // //         <h2>Child components</h2>
// // //         <GrandChild username={username}/>
        
// // //     </div>
// // //   )
// // //     }

// // //   function GrandChild({username}) {
// // //   return (
// // //     <div>
// // //         <h2>GrandChild components</h2>
// // //         <h2>hi hello my name is: {username.name}</h2>
// // //     </div>
// // //   )
// // //     }

// // //   return (
// // //     <>
// // //     <Child username={name}/>
// // //     </>
// // //   )
// // // }

// // // export default App

// // // import User from "./assets/05-11-2026/Context API/Propsdrilling/User"
// // // import Profile from "./assets/05-11-2026/Context API/Propsdrilling/Profile"

// // // function App() {
// // //    const  username = "ramesh";
// // //   return (
    
// // //     <div>
// // //       <User.Provider value={username}>
// // //         <h1>My application</h1>
// // //         <Profile/>
// // //       </User.Provider>
// // //     </div>
// // //   )
// // // }

// // // export default App

// // //  provider

// // // import User from "./assets/05-11-2026/Context API/Propsdrilling/User"
// // // import Profile from "./assets/05-11-2026/Context API/Propsdrilling/Profile"

// // // function App() {
// // //    const  username = "ramesh";
// // //   return (
    
// // //     <div>
// // //       <User.Provider value={username}>
// // //         <h1>My application</h1>
// // //         <Profile/>
// // //       </User.Provider>
// // //     </div>
// // //   )
// // // }

// // // export default App

// // // consumer

// // // import User from "./assets/05-11-2026/Context API/Propsdrilling/User"
// // // import Profile from "./assets/05-11-2026/Context API/Propsdrilling/Profile"
// // // function App() {
// // //   return (
    
// // //     <div>
// // //       <User.Provider value="ramesh">
// // //         <Profile/>
// // //       </User.Provider>
// // //     </div>
// // //   )
// // // }

// // // export default App



// // // import User from "./assets/05-11-2026/Context API/Propsdrilling/User"
// // // import Profile from "./assets/05-11-2026/Context API/Propsdrilling/Profile"
// // // function App() {
// // //   return (
    
// // //     <div>
// // //       <User.Provider value="ramesh">
// // //         <Profile/>
// // //       </User.Provider>
// // //     </div>
// // //   )
// // // }

// // // export default App
// // // import {useReducer} from "react"

// // // function ReducerFunction(state, action) {
// // //   switch (action.type) {
// // //     case "Increment":
// // //       return state + 1
// // //     case "Decrement":
// // //       return state - 1
// // //     case "Reset":
// // //       return 0
// // //     default:
// // //       return state
// // //   }
// // // }

// // // function App() {

// // //   const [count ,dispatch]=useReducer(ReducerFunction,0);

// // //   return (
// // //     <div>
// // //       <h2>count:{count}</h2>
     
// // //      <button onClick={()=>{dispatch({type:"Increment"})}}>Increment</button>

// // //      <br />
// // //      <br />
// // //      <button onClick={()=>{dispatch({type:"Decrement"})}}>Decrement</button>

// // //      <br />
// // //      <br />
// // //      <button onClick={()=>{dispatch({type:"Reset"})}}>Reset</button>

// // //     </div>
// // //   )
// // // }

// // // export default App














// // // import {useReducer} from "react"
// // // const initialState={
// // //     name:"",
// // //     email:"",
// // //     age:0
// // //   }
// // // function ReducerFunction(state, action) {
// // //   switch (action.type) {
// // //     case "Update_name":
// // //       return {
// // //         ...state, name: action.payload
// // //       };
// // //     case "Update_email":
// // //       return {
// // //         ...state, email: action.payload
// // //       };
// // //     case "Update_age":
// // //       return {
// // //         ...state,age:action.payload
// // //       };

// // //     case "Reset":
// // //       return initialState;

// // //     default:
// // //       return state
// // //   }
// // // }

// // // function App() {

// // //   const [state ,dispatch]=useReducer(ReducerFunction,initialState);

// // //   return (
// // //     <div>
// // //       <h2>Student Details</h2>

// // //       <input
// // //           placeholder="Enter your name"
// // //           value={state.name}
// // //           onChange={(e)=>{
// // //             dispatch({
// // //               type:"Update_name",
// // //               payload: e.target.value
// // //             })
// // //           }}
// // //       />

// // //       <br /><br />

// // //       <input
// // //           placeholder="Enter your Email"
// // //           value={state.email}
// // //           onChange={(e)=>{
// // //             dispatch({
// // //               type:"Update_email",
// // //               payload: e.target.value
// // //             })
// // //           }}
// // //       />

// // //       <br />
// // //       <br />

// // //       <input
// // //           placeholder="Enter your age"
// // //           value={state.age}
// // //           onChange={(e)=>{
// // //             dispatch({
// // //               type:"Update_age",
// // //               payload: e.target.value
// // //             })
// // //           }}
// // //       />


// // //          <h3> Student Information</h3>

// // //          <p>Name:{state.name}</p>
// // //          <p>Email:{state.email}</p>
// // //          <p>age:{state.age}</p>

// // //          <button onClick={()=>dispatch({type:"Reset"})}>Reset</button>

// // //     </div>
// // //   )
// // // }

// // // export default App



// // // import useComponents from './assets/05-11-2026/Custom_Hook/useComponents'

// // // function App() {

// // //   const {count,increment,decrement}=useComponents();
// // //   return (
// // //     <div>
// // //       <h2>count:{count}</h2>
// // //       <button onClick={increment}>increment</button>
// // //       <br />
// // //       <br />
// // //       <button onClick={decrement}>increment</button>
// // //     </div>
// // //   )
// // // }

// // // export default App


// // //  import UseCountertwo from "./assets/05-11-2026/Custom_Hook/useCountertwo";
// // // function App() {
// // //   return (
// // //     <div>
// // //       <UseCountertwo/>
// // //     </div>
// // //   )
// // // }

// // // export default App
// // // import Form_Handling from './assets/06-11-2026/Custom_Hook/Form_Handling'

// // // function App() {

// // //   return (
// // //     <div>
// // //        < Form_Handling/>
// // //     </div>
// // //   )
// // // }

// // // export default App

// // // import UseRef from "./assets/06-11-2026/Advance_React/UseRef";

// // // function App() {
// // //   return (
// // //     <div>
// // //       <UseRef/>
// // //     </div>
// // //   )
// // // }

// // // export default App


// // // import Dom_Reference from "./assets/06-11-2026/Advance_React/Dom_Reference";

// // // function App() {
// // //   return (
// // //     <div>
// // //       < Dom_Reference/>
// // //     </div>
// // //   )
// // // }

// // // export default App


// // // import Uncontrolled from "./assets/06-11-2026/Advance_React/Uncontrolled";
// // // import Resuable from "./assets/06-11-2026/Advance_React/Resuable";
// // // 

// // // function App() {
// // //   return (
// // //     <div>
// // //       <Uncontrolled />
// // //       <Resuable name="Login"/>
// // //       <Resuable name="Register"/>
// // //       <Resuable name="submit"/>
      
// // //     </div>
// // //   )
// // // }

// // // export default App



// // // import ComponentCopostion from "./assets/06-11-2026/ComponentCopostion";

// // // function App() {
// // //   return (
// // //     <div>
// // //       < ComponentCopostion >
// // //       <h2>Student details</h2>
// // //       <h2>Student :Ramesh</h2>
// // //       <h2>Course: react</h2>
// // //       </ComponentCopostion>
// // //     </div>
// // //   )
// // // }

// // // export default App

// // // import ErrorHandling from "./assets/06-11-2026/Advance_React/ErrorHandling";

// // // function App() {
// // //   return (
// // //     <ErrorHandling/>
// // //   )
// // // }

// // // export default App


// // // import UserContext from "./assets/06-11-2026/Context_Api/UserContext";
// // // import Profile from "./assets/06-11-2026/Context_Api/Profile";
// // // import Home from "./assets/06-11-2026/Context_Api/Home";

// // // function App() {
// // //   const username="ramesh";
// // //   return (
// // //     <div>
// // //        <UserContext.Provider value={username}>
// // //         <Profile/>
// // //         <Home/>
// // //        </UserContext.Provider>
// // //     </div>
// // //   )
// // // }

// // // export default App


// // // // using props drilling methods
// // // import Child from './assets/06-11-2026/Context_Api/Child'

// // // function App() {
// // //   const name ="kumar",email="ramesh@123.com"

// // //   return (
// // //     <>
// // //      <Child name={name} email={email} />    
// // //     </>
// // //   )
// // // }

// // // export default App;


// // // consumer and provider


// // // import SchoolPrincipal from "./assets/06-11-2026/Context_Api/SchoolPrincipal"
// // // import Staff from "./assets/06-11-2026/Context_Api/Staff";

// // // function App() {

// // //   return (
// // //     <div>
// // //     <SchoolPrincipal.Provider value="ramesh">
// // //       < Staff/>

// // //     </SchoolPrincipal.Provider>
  
// // //     </div>
// // //   )
// // // }

// // // export default App


// // // redux

// // // import {useSelector,useDispatch} from "react-redux"

// // // import {increment,decrement} from"./assets/10-11-2026/Redux/CreateCounter"
// // // function App() {

// // //   const count =useSelector(
// // //     (state)=>state.count.count
// // //   );
// // //   const dispatch= useDispatch();
// // //   return (
// // //     <div>
// // //           <h1>count:{count}</h1>
// // //           <button onClick={()=>dispatch(increment())}>Increment</button>
// // //           <br />
// // //           <br />
// // //           <button onClick={()=>dispatch(decrement())}>Decrement</button>

// // //           <button onClick={()=>dispatch(reset())}>Reset</button>
// // //     </div>
// // //   )
// // // }

// // // export default App



// // // import UserContext from "./assets/11-11-2026/ContextAPI/UserContext";
// // // import GlobalState from "./assets/11-11-2026/ContextAPI/GlobalState"

// // // function App() {
// // //   const name="Ramesh"
// // //   return (
// // //     <>
// // // <UserContext.Provider value={name}>
// // // < GlobalState/>
// // // </UserContext.Provider>
// // //     </>
// // //   )
// // // }

// // // export default App

// // // Global access te data using useState

// // // import UserContext from './assets/11-11-2026/Globalstate_with _Usestate/UserContext'
// // // import Home from "./assets/11-11-2026/Globalstate_with _Usestate/Home"
// // // import {useState} from "react"
// // // function App() {
// // //   const [name, setName]=useState("ramesh");
// // //   return (
// // //     <div>
// // //         <UserContext.Provider value={{name,setName}}>
// // //           <Home/>
// // //         </UserContext.Provider>
// // //     </div>
// // //   )
// // // }

// // // export default App


// // // using consumer

// // // import Principal from "./assets/11-11-2026/Consumer/Principal";
// // // import Staff from "./assets/11-11-2026/Consumer/Staff";
// // // function App() {

// // //   const name= "ramesh";
// // //   return (
// // //     <>
// // //        <Principal.Provider value={name}>
// // //         <Staff/>
// // //        </Principal.Provider>
// // //     </>
// // //   )
// // // }

// // // export default App





// // import { useSelector,useDispatch } from "react-redux";
// // import {increment,decrement,reset} from "./assets/11-11-2026/Redux and Redux Toolkit/CreateSlice"
// // function App() {

// //   const count= useSelector((state)=>state.Counter.value);

// //   const dispatch =useDispatch();
// //   return (
// //     <>
// //        <h2>count:{count}</h2>

// //       <button onClick={() => dispatch(increment())}>Increment</button>
// //        <br />
// //        <br />
// //       <button onClick={() => dispatch(decrement())}>Decrement</button>

// //       <br/>

// //       <button onclick={()=>dispatch(reset())}>Reset</button>
// //     </>
// //   )
// // }

// // export default App


// import { lazy, Suspense } from "react";
// import { BrowserRouter, Routes, Route,Link, Router } from "react-router-dom";
// // import Dashboard from "./assets/05-11-2026/React_router/Dashboard";
// // import Home from "./assets/05-11-2026/React_router/Home";
// // import Profile from "./assets/05-11-2026/React_router/Profile";
// // import Setting from "./assets/05-11-2026/React_router/Setting";
// // import Page_404 from "./assets/05-11-2026/React_router/Page_404";
// //  import Student from "./assets/05-11-2026/React_router/Student";
// // import Home1 from "./assets/11-11-2026/Redux and Redux Toolkit/Home1";
// // import Profile1 from "./assets/11-11-2026/Redux and Redux Toolkit/Profile1";
// // import AccessHome from "./assets/11-11-2026/Redux/AccessHome"
// // import Accessprofile from "./assets/11-11-2026/Redux/Accessprofile"
// // import AccessPerson from "./12-11-2026/Redux/AccessPerson";
// // import Homepage from "./12-11-2026/Pages/Homepage";
// // import AboutPage from "./12-11-2026/Pages/AboutPage";
// // import CounterPage from "./12-11-2026/Pages/CounterPage";
// import GetMethod from "./assets/12-11-2026/API fundamentals/GetMethod"
// import PostMethod from "./assets/12-11-2026/API fundamentals/PostMethod";
// import Login from "./16-11-2026/Conditional_Rendering_React/Login";
// import DashBoard from "./16-11-2026/Conditional_Rendering_React/DashBoard";
// import Task from "./16-11-2026/Project/Task";
// import UseEffect_with_dependency from "./18-11-2026/UseEffect_Hooks/UseEffect_with_dependency";
// import UseEffect_without_dependency from "./18-11-2026/UseEffect_Hooks/UseEffect_without_dependency";
// import UseEffect_Empty_dependency from "./18-11-2026/UseEffect_Hooks/UseEffect_Empty_dependency";
// import CleanupInterval from "./18-11-2026/UseEffect_Hooks/CleanupInterval";
// import Api_Cancel_Request from "./18-11-2026/UseEffect_Hooks/Api_Cancel_Request";
// import GET_Method from "./18-11-2026/API/GET_Method";
// import POST_Method from "./18-11-2026/API/POST_Method";
// import PUT_Method from "./18-11-2026/API/PUT_Method";
// import DELETE_Method from "./18-11-2026/API/DELETE_Method";
// import PATCH_Method from "./18-11-2026/API/PATCH_Method";
// import PATCH_Axios_Method from "./18-11-2026/API/PATCH_Axios_Method";
// import Controlled_Component from "./19-11-2026/Controlled_compoenets/Controlled_Component";
// import Multiple_Controlled_Components from "./19-11-2026/Controlled_compoenets/Multiple_Controlled_Components";
// import Uncontrolled_Components from "./19-11-2026/Uncontrolled_Components/Uncontrolled_Components";
// import Multiple_Uncontrolled_Components from "./19-11-2026/Uncontrolled_Components/Multiple_Uncontrolled_Components";
// import Text_Field from "./23-11-2026/Dynamic_Form_Handling/Text_Field";
// import Task1 from "./23-11-2026_Task/Task1";
// import Task2 from "./23-11-2026_Task/Task2";
// import Dynamic_Text_field from "./23-11-2026/Dynamic_Form_Handling/Dynamic_Text_field";
// import Text_Area from "./23-11-2026/Dynamic_Form_Handling/Text_Area";
// import DroupDown from "./23-11-2026/Dynamic_Form_Handling/DroupDown";
// import RadioButton from "./23-11-2026/Dynamic_Form_Handling/RadioButton";
// import CheckBox from "./23-11-2026/Dynamic_Form_Handling/CheckBox";
// import FileInput from "./23-11-2026/Dynamic_Form_Handling/FileInput";
// import Student_Form from "./23-11-2026/Dynamic_Form_Handling/Assessment/Student_Form";
// import HOC from "./24-11-2026/Highter_order_components/HOC";
// import EnhancedDetail from "./24-11-2026/Highter_order_components/HOC_Pops";
// import ManagedData from "./24-11-2026/Creating_ HOC/ManagedData";
// import StoreData_HOC from "./24-11-2026/Authentication_HOC/StoreData_HOC";
// import Fragemnet from "./26-11-2026/Fragment/Fragemnet";
// import Without_Fragment from "./26-11-2026/Fragment/Without_Fragment";
// import Manage from "./26-11-2026/Fragment/Manage";
// import Custom_Hook from "./26-11-2026/Custom_Hooks/Custom_Hook";
// import Manages from "./26-11-2026/Custom_Hooks/useFetch/Manages";
// import MaintainData from "./26-11-2026/HOC_components/HOC/MaintainData";
// import Enhancedata from "./26-11-2026/HOC_components/HOC_Props/UserData";
// import DashBoardinformation from "./26-11-2026/HOC_components/Authentication/DashBoardinformation";
// import UserDetails from "./26-11-2026/HOC_components/Loading_HOC/UserDetails";
// import ParentComponents from "./27-11-2026/PureComponents/ParentComponents";
// import Child_Components from "./27-11-2026/React_Memo()/Without_Uisng_React_Memo/Child_Components";
// import Child_Component from "./27-11-2026/React_Memo()/With_using_ReactMemo/Child_componnet";
// import UserProfile from "./27-11-2026/React_Memo()/Real_Time_Profie/UserProfile";
// import Calculating_Number from "./27-11-2026/UseMemo()/Calculating_Number";
// import Product_Flitering from "./27-11-2026/UseMemo()/Product_Flitering";
// import React_Callback from "./27-11-2026/React_Callback()/React_Callback";
// import Child from "./27-11-2026/React_Callback()/Child";
// import Usememo_Without from "./27-11-2026/UseMemo()/useMemo_without";
// import Functional_Components from "./30-11-2026/React_Fundamentals/Components/Functional_Components/Functional_Components";
// import Welcome from "./30-11-2026/React_Fundamentals/Components/Class_Components/Class_Components";
// import Jsx_Button from "./30-11-2026/React_Fundamentals/JSX/Jsx_Button";
// import Props from "./30-11-2026/React_Fundamentals/Props/Props";
// import Destructuring_Props from "./30-11-2026/React_Fundamentals/Props/Destructuring_Props";
// import Adding_Count from "./30-11-2026/React_Fundamentals/State/Adding_Count";
// import Student_1 from "./30-11-2026/React_Fundamentals/Parent_and_Child_communication/Parent_to_Child_Communication/Student_1";
// import Staff from "./30-11-2026/React_Fundamentals/Parent_and_Child_communication/Child_to_Parent_Communication/Staff";
// import Principal from "./30-11-2026/React_Fundamentals/Parent_and_Child_communication/Child_to_Child_communication/Principal";
// import IF_else_Statement from "./01-12-2026/Conditional_Rendering/IF_else_Statement/IF_else_Statement";
// import Login_Condition from "./01-12-2026/Conditional_Rendering/IF_else_Statement/Login_Condition";
// import Checkin from "./01-12-2026/Conditional_Rendering/Ternary_Operator_conditional/Checkin";
// import Logical_And from "./01-12-2026/Conditional_Rendering/Logical_AND/Logical_And";
// import Student_Grade from "./01-12-2026/Conditional_Rendering/Switch_Statement/Student_Grade";
// import List_Product from "./01-12-2026/List_Rendering/List_Product";
// import DataManaged from "./01-12-2026/UseState/DataManaged";
// import UseEffect from "./01-12-2026/UseEffect/UseEffect";
// import With_dependency from "./01-12-2026/UseEffect/With_dependency_UseEffect/With_dependency";
// import Without_Dependency from "./01-12-2026/UseEffect/Without_depedency_useEffect/Without_Dependency";
// import Empty_Depden from "./01-12-2026/UseEffect/Empty_Dependency/Empty_Depden";
// import GetData from "./01-12-2026/API_Calls/API_Handling/GetData";
// import Post from "./01-12-2026/API_Calls/API_Handling/Post";
// import PUT_Data from "./01-12-2026/API_Calls/API_Handling/PUT_Data";
// import Patch from "./03-12-2026/API_Calls/Patch";
// import Delete from "./03-12-2026/API_Calls/Delete";
// import Useref_Focus from "./03-12-2026/UseRef/Useref_Focus";
// import ManageInformation from "./03-12-2026/Context_API/ContextAPI_method/ManageInformation";
// import Managed_Datas from "./03-12-2026/Context_API/Cart_Product/Managed_Datas"
// import UseReducer from "./03-12-2026/UseReducer/UseReducer";
// import ShareData from "./03-12-2026/Redux_Topics/Redux/ShareData";
// import Parent_without_reactmemo from "./04-12-2026/Perform_Optimization/React.memo() method/Without_React.memo()/Parent_without_reactmemo";
// import Parent_with_Reactmemo from "./04-12-2026/Perform_Optimization/React.memo() method/With_React.memo() method/Parent_with_Reactmemo";
// import Product_Data from "./04-12-2026/Perform_Optimization/usememo() method/Product_Data";
// import UseCallback_Method from "./04-12-2026/Perform_Optimization/useCallBack()method/UseCallback_Method";
// import Parent_method from "./04-12-2026/Perform_Optimization/useCallBack()method/React_memo_&_use_callback/Parent_method";
// import User_Custom_Hooks from "./04-12-2026/Perform_Optimization/Custom_Hooks/UseFetch_API/User_Custom_Hooks";
// import UserForm_Hooks from "./04-12-2026/Perform_Optimization/Custom_Hooks/UseForm_method/UserForm_Hooks";
// import Lazy_Loading from "./07-12-2026/Lazy_Loading/Lazy_Loading";









// function App() {
//   return (
//       <BrowserRouter>
//       {/* <Link to="/">Go to home page</Link>
//       <Link to="/Home">HomePage </Link>{"|"} 
//       <Link to="/AboutPage">AboutPage </Link>{"|"}
//       <Link to="/CounterPage">CounterPage </Link>{"|"} */}
      
//       <Routes>
//         {/* <Route path="/Dashboard" element={<Dashboard/>}/>
//         <Route path="/Home" element={<Home/>}/>
//         <Route path="/Profile" element={<Profile/>}/>
//         <Route path="/Setting" element={<Setting/>}/>
//         <Route path ="*" element={<Page_404/>}/>
//         <Route path='/Home1' element ={<Home1/>}/>
//         <Route path="/Profile" element ={< Profile1/>}/>
//         <Route path="/Student/:id/:name" element={<Student />}/>
//         <Route path="/AccessHome" element ={<AccessHome/>}/>
//         <Route path="/Accessprofile" element ={<Accessprofile/>}/>
//         <Route path="./" element={< AccessPerson/>}/>

//         <Route path="/HomePage" element={<Homepage />} />
//         <Route path="/AboutPage" element={<AboutPage />} />
//         <Route path="/CounterPage" element={<CounterPage />}/> */}
//         {/* <Route path="/GetMethod"element={<GetMethod />} />
//         <Route path="/PostMethod"element={<PostMethod />} /> */}
//         {/* <Route path="/Login" element={<Login />}/> */}
//         {/* <Route path="/DashBoard" element ={<DashBoard/>}/>
//         <Route path="/Task" element={< Task/>}/>
//         <Route path="/UseEffect_with_dependency" element ={<UseEffect_with_dependency />} />
//         <Route path="/UseEffect_without_dependency" element={<UseEffect_without_dependency/>}/>
//         <Route path="UseEffect_Empty_dependency" element={<UseEffect_Empty_dependency/>}/>
//         <Route path="/CleanupInterval" element={<CleanupInterval />}/>
//         <Route path="Api_Cancel_Request" element={<Api_Cancel_Request/>}/>
//         <Route path="/GET_Method" element={<GET_Method/>} />
//         <Route  path="/POST_Method" element ={<POST_Method/>}/>
//         <Route path="/PUT_Method" element={<PUT_Method/>}/>
//         <Route path="/DELETE_Method" element={<DELETE_Method/>}/>
//         <Route path="/PATCH_Method" element={<PATCH_Method/>}/>
//         <Route path="/PATCH_Axios_Method" element={<PATCH_Axios_Method/>}/>
//         <Route path="/Controlled_Component" element={<Controlled_Component/>}/>
//         <Route path="/Multiple_Controlled_Components" element={<Multiple_Controlled_Components/>} />
//         <Route path="/Uncontrolled_Components" element={<Uncontrolled_Components/>}/>
//         <Route path="/Multiple_Uncontrolled_Components" element={<Multiple_Uncontrolled_Components/>}/>
//         <Route path="/Text_Field" element={<Text_Field/>}/>
//         <Route path="/Task1" element={<Task1/>}/>
//         <Route path="/Task2" element ={<Task2/>}/>
//         <Route path="/Dynamic_Text_field" element={<Dynamic_Text_field/>}/>
//         <Route path="/Text_Area" element={<Text_Area/>}/>
//         <Route path="/Droupdown" element={<DroupDown/>}/>
//         <Route path="/RadioButton" element={<RadioButton/>}/>
//         <Route path="/CheckBox" element ={<CheckBox/>}/>
//         <Route path="/FileInput" element ={<FileInput/>}/>
//         <Route path="/Student_Form" element={<Student_Form/>}/>
//         <Route path="/HOC" element={<HOC />} />
//        <Route path="/EnhancedDetail" element={< EnhancedDetail name="Ramesh"/>}/>
//        <Route path="/ManagedData" element={<ManagedData/>}/>
//        <Route path="/StoreData_HOC" element={<StoreData_HOC/>}/> */}
//        {/* <Route path="/Fragemnet" element={<Fragemnet />}/>
//        <Route path="Without_Fragment" element={<Without_Fragment/>}/>
//        <Route path="Manage" element={<Manage/>}/>
//        <Route path="Custom_Hook" element={<Custom_Hook/>}/>
//        <Route path="/Manages" element={<Manages/>}/>
//        <Route path="MaintainData" element={<MaintainData/>}/>
//        <Route path="/Enhancedata" element={<Enhancedata name="Ramesh kumar "/>}/>
//        <Route path="/DashBoardinformation" element={<DashBoardinformation  name="sanjai kumar"/>}/>
//       <Route path="/UserDetails" element={<UserDetails />} />
//       <Route path="ParentComponents" element={<ParentComponents/>}/>
//       <Route path="Child_Components" element={<Child_Components name="ramesh kumar"/>}/>
//       <Route path="Child_Component" element={<Child_Component/>}/>
//       <Route path="UserProfile" element={<UserProfile/>}/>
//       <Route path="Calculating_Number" element={<Calculating_Number/>}/>
//       <Route path="Product_Flitering" element={<Product_Flitering/>}/>
//       <Route path="React_Callback" element={<React_Callback/>}/>
//       <Route path="Child" element={<Child/>}/>
//       <Route path="Usememo_Without" element={<Usememo_Without/>}/> */}
       
//        {/* 30-11-2026 */}
//        {/* <Route path="Functional_Components" element={<Functional_Components/>}/>
//       <Route path="/Welcome" element={<Welcome/>}/>
//       <Route path="/Jsx_Button" element={<Jsx_Button/>}/>
//        <Route path="/Props" element={<Props  name="Ramesh" age="25" Email="rameshcs123@gmail.com" Course="React" />}/> */}
//       {/* <Route path="/Props" element={<Props name="Kumar" age="26" Email="kumarcs123@gmail.com" Course="Java" />}/>
//       <Route path="/Destructuring_Props" element={<Destructuring_Props name="Ramesh" age={26} email="ramesh@123gmail.com" Department="BE(CSE)" contact="123467890" passedout={2026}/>}/>
//       <Route path="Adding_Count" element={<Adding_Count/>}/>

//       <Route path="Student_1" element={<Student_1 name="Ramesh" Age={26} Company="NYB-infotech Pvt"/>}/>
//       <Route path="/Staff" element={<Staff/>}/>
//       <Route path="/Principal" element={<Principal/>}/> */}

//       {/* 01-12-2026 */}
//         {/* <Route path="/IF_else_Statement" element={<IF_else_Statement/>}/>
//         <Route path="/Login_Condition" element={<Login_Condition/>}/>
//         <Route path="/Checkin" element={<Checkin/>}/>
//         <Route path="/Logical_And" element={<Logical_And/>}/>
//         <Route path="Student_Grade" element={<Student_Grade/>}/>
//         <Route path="/List_Product" element={<List_Product/>}/>
//         <Route path="/DataManaged" element={<DataManaged />}/>
//         <Route path="/UseEffect" element={<UseEffect/>}/>
//         <Route path="/With_dependency" element={<With_dependency/>}/>
//         <Route path="/Without_Dependency" element={<Without_Dependency/>}/>
//         <Route path="Empty_Depden" element={<Empty_Depden/>}/>
//         <Route path="/GetData" element={<GetData />}/>
//         <Route path="/Post" element={<Post/>}/>
//         <Route path="/PUT_Data" element={<PUT_Data/>}/> */}

//         {/* 03-12-2026 */}

//         {/* <Route path="/Patch" element={<Patch/>}/>
//         <Route path="/Delete" element={<Delete/>}/>
//         <Route path="/Useref_Focus" element={<Useref_Focus/>}/>
//         <Route path="/ManageInformation" element={<ManageInformation/>}/>
//         <Route path="/Managed_Datas" element={<Managed_Datas/>}/>
//         <Route path="/UseReducer" element={<UseReducer/>}/>
//         <Route path="/ShareData" element={<ShareData/>}/>
//          */}


//          {/* 04-12-2026 */}

//          <Route path="/Parent_without_reactmemo" element={<Parent_without_reactmemo/>}/>
//          <Route path="/Parent_with_Reactmemo" element={<Parent_with_Reactmemo/>}/>
//          <Route path="/Product_Data" element={<Product_Data/>}/>
//          <Route path="/UseCallback_Method" element={<UseCallback_Method/>}/>
//          <Route path="/Parent_method" element={<Parent_method/>}/>
//          <Route path="/User_Custom_Hooks" element={<User_Custom_Hooks/>}/>
//          <Route path="/UserForm_Hooks" element={<UserForm_Hooks/>}/>

//          <Route path="Lazy_Loading" element={<Lazy_Loading/>}/>
         
//       </Routes>
//       </BrowserRouter>
//   )
// }

// export default App;


// import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
// import Manga_Data from './07-12-2026/React_Router/React_navigation/Manga_Data'
// import Lazy_Loading from './07-12-2026/Lazy_Loading/Lazy_Loading';
// import Link_Paegs from './07-12-2026/React_Router/React_navigation/Link_Paegs';
// import Product from './07-12-2026/React_Router/Dynamic_Routes/using_ID/Product';
// import Employees from './07-12-2026/React_Router/Dynamic_Routes/Dynamic_Using_ID/Employees';
// import Home from './07-12-2026/React_Router/Dynamic_Routes/UseNavigation/Home';
// import About from './07-12-2026/React_Router/Dynamic_Routes/UseNavigation/About';
// import Contact from './07-12-2026/React_Router/Dynamic_Routes/UseNavigation/Contact';
// import Profile from './07-12-2026/React_Router/Dynamic_Routes/Nested_Routes/Profile';
// import Setting from './07-12-2026/React_Router/Dynamic_Routes/Nested_Routes/Setting';
// import Report from './07-12-2026/React_Router/Dynamic_Routes/Nested_Routes/Report';
// import Dashboard from './07-12-2026/React_Router/Dynamic_Routes/Nested_Routes/Dashboard';
// import Controlled_Components from './08-12-2026/Components/Controlled_Components/Controlled_Components';
// import Uncontrolled_Components from './08-12-2026/Components/UnControlled_Components/uncontrolled_Components';
// import Registration_Form from './08-12-2026/Form_Handling/Registration_Form';
// import Form_Register from './08-12-2026/Form_Validation/Form_Register';
// import Student_Register_form from './08-12-2026/Form_Validation/Student_Register_form';
// import Dynamic_Field from './08-12-2026/Dynamic_Form_Field/Dynamic_Field';
// import Get_Method from './09-12-2026/API_Calls/Get_Method';
// import Post_method from './09-12-2026/API_Calls/Post_method';
// import Patch_Method from './09-12-2026/API_Calls/Patch_Method';
// import Put_Method from './09-12-2026/API_Calls/Put_Method';
// import Delete_Method from './09-12-2026/API_Calls/Delete_Method';
// import Delete_Method_axios from './09-12-2026/API_Calls/Delete_Method_axios';
// import Query_Parameter from './09-12-2026/Query_Parameters/Query_Parameter';
// import Get_Error_Handling from './09-12-2026/Error_Handling/Get_Error_Handling';
// import Post_Error_Handling from './09-12-2026/Error_Handling/Post_Error_Handling';
// import Manage_Theme_Data from './10-12-2026/Context_API/Manage_Data';
// import Manage_Data from './10-12-2026/Context_API/Manage_Data';
// import Reducer from './10-12-2026/UseReducer/Reducer';
// import UseReducer from './10-12-2026/UseReducer/UseReducer_method/UseReducer';
// import Data_Store from './10-12-2026/Global_State/Data_Store';
// import Maintain_Data_Redux from './10-12-2026/Redux/Redux_ToolKit_Method/Maintain_Data_Redux';
// import Access_Data from './10-12-2026/Redux/Redux_Toolkit_practice/Access_Data';
// import Parent from './14-12-2026/React.Memo()/Without_react_memo()/Parent';
// import Admin from './14-12-2026/React.Memo()/With_react_memo()/Admin';
// import UseMemo from './14-12-2026/useCallback()/Simple_Example/UseMemo';
// import Products from "./14-12-2026/useCallback()/Product_Example/Products"
// import UseCallback from './14-12-2026/useCallbacks()/useCallback_simple/UseCallback';
// import Simple_Examle from './14-12-2026/useCallbacks()/UseCallback_react_memo/Simple_Examle';
// import Manage_Lazy_Loading from './14-12-2026/LazyLoading()/Manage_Lazy_Loading';
// import Manage_Data_Code_Splitting from './14-12-2026/CodeSplitting/Manage_Data_Code_Splitting';



// function App() {
//   return (
//     <>
//     <BrowserRouter>
      
//       <Link to="/Lazy_Loading">Lazy_Loading</Link>{" || "}
//       <Link to="/Manga_Data">Manga_Data</Link>{" || "}
//       <Link to="/Link_paegs">Link_paegs</Link>  {" || "}
//       <Link to="/Employees">Employees</Link>{" || "}
//       <Link to="/Dashboard">DashBoard</Link>{" || "}
//       <Link to="/Controlled_Components">Controlled_Components</Link>{" || "}
//       <Link to="/UnControlled_Components">UnControlled_Components</Link>{" || "}
//       <Link to="/Registration_Form">Registration_Form</Link>{" || "}
//       <Link to="/Form_Register" >Form_Register</Link>{" || "}
//       <Link to="/Student_Register_form">Student_Register_form</Link>{" || "}
//       <Link to="/Dynamic_Field">Dynamic_Field</Link>{" || "}
//       <Link to="/Get_Method">Get_Method</Link>{" || "}
//       <Link to="Post_method">Post_method</Link>{" || "}
//       <Link to="/Patch_Method">Patch_Method</Link>{" || "}
//       <Link to="/Put_Method">Put_Method</Link>{" || "}
//       <Link to="/Delete_Method">Delete_Method</Link>{" || "}
//       <Link to="/Delete_Method_axios">Delete_Method_axios</Link>{" || "}
//       <Link to="/Query_Parameter">Query_Parameter</Link>{" || "}
//       <Link to="/Get_Error_Handling">Get_Error_Handling</Link>{" || "}
//       <Link to="/Post_Error_Handling">Post_Error_Handling</Link>{" || "}
//       <Link to="/Manage_Data">Manage_Data</Link> {" || "}
//       <Link to="/Reducer">Reducer</Link>{" || "}
//       <Link to="/UseReducer">UseReducer</Link>{" || "}
//       <Link to="/Data_Store">Data_Store</Link> {" || "}
//       <Link to="/Maintain_Data_Redux">Maintain_Data_Redux</Link> {" || "}
//       <Link to="/Access_Data">Access_Data</Link> {" || "}
//       <Link to="/Parent">Parent</Link>{" || "}
//       <Link to="/Admin">Admin</Link>{" || "}
//       <Link to="/UseMemo">UseMemo</Link> {" || "}
//       <Link to="/Products">Products</Link> {" || "}
//       <Link to="/UseCallback">UseCallback</Link>{" || "}
//       <Link to="/Simple_Examle">Simple_Examle</Link>{" || "}
//       <Link to="/Manage_Lazy_Loading">Manage_Lazy_Loading</Link>{" || "}
//       <Link to="/Manage_Data_Code_Splitting">Manage_Data_Code_Splitting</Link>{" || "}
        
      

     
     
//     <Routes>
//           <Route path="/Lazy_Loading" element={<Lazy_Loading/>}/>
//          <Route path="/Manga_Data" element={<Manga_Data/>}/>
//          <Route path="/Link_Paegs/*" element={<Link_Paegs/>}/>
        
//          <Route path="/Product/:id" element={<Product/>}/>
//          <Route path="/Employees/:id" element={<Employees/>}/>
//          <Route path="/" element={<Home/>}/>
//          <Route path="/About" element={<About/>}/>
//          <Route path="/Contact" element={<Contact/>}/>
//          <Route path="/Profile" element={<Profile/>}/>
//          <Route path="/Setting" element={<Setting/>}/>
//          <Route path="/Report" element={<Report/>}/>
//          <Route path="/Dashboard" element={<Dashboard/>}/>
//          <Route path="/Controlled_Components" element={<Controlled_Components/>}/>
//          <Route path="/Uncontrolled_Components" element={<Uncontrolled_Components/>}/>
//          <Route path="/Registration_Form" element={<Registration_Form/>}/>
//          <Route path="/Form_Register" element={<Form_Register/>}/>
//          <Route path="/Student_Register_form" element={<Student_Register_form/>}/>
//          <Route path="/Dynamic_Field" element={<Dynamic_Field/>}/>
//          <Route path="/Get_Method" element={<Get_Method/>}/>
//          <Route path="Post_method" element={<Post_method/>}/>
//          <Route path="/Patch_Method" element={<Patch_Method/>}/>
//          <Route path="/Put_Method" element={<Put_Method/>}/>
//          <Route path="/Delete_Method" element={<Delete_Method/>}/>
//          <Route path="/Delete_Method_axios" element={<Delete_Method_axios/>}/>
//          <Route path="/Query_Parameter" element={<Query_Parameter/>}/>
//          <Route path="/Get_Error_Handling" element={<Get_Error_Handling/>}/>
//          <Route path="/Post_Error_Handling" element={<Post_Error_Handling/>}/>
//          <Route path="/Manage_Data" element={<Manage_Data/>}/>
//          <Route path="/Reducer" element={<Reducer/>}/>
//          <Route path="UseReducer" element={<UseReducer/>}/>
//          <Route path="/Data_Store" element={<Data_Store/>}/>
//          <Route path="/Maintain_Data_Redux" element={<Maintain_Data_Redux/>}/>
//          <Route path="/Access_Data" element={<Access_Data/>}/>
         
//          <Route path="/Parent" element={<Parent />}/>
//          <Route path="/Admin" element={<Admin />}/>
//          <Route path="/UseMemo" element={<UseMemo/>}/>
//          <Route path="/Products" element={<Products/>}/>
//          <Route path="/UseCallback" element={<UseCallback/>}/>
//          <Route path="/Simple_Examle" element={<Simple_Examle/>}/>
//          <Route path="/Manage_Lazy_Loading" element={<Manage_Lazy_Loading/>}/>
//          <Route path="/Manage_Data_Code_Splitting" element={<Manage_Data_Code_Splitting/>}/>
        
        
         
//     </Routes>
//     </BrowserRouter>
//     </>
//   )
// }

// export default App;





import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import Home_Page from './15-12-2026/React_Router/Home_Page'
import About_page from './15-12-2026/React_Router/About_page'
import Service_page from './15-12-2026/React_Router/Service_page'
import "./App.css";
import Maintain_display from './15-12-2026/Dynamic_Routes/maintain_display';
import Home_Display from './15-12-2026/Dynamic_Routes/Home_Display';
import Home_pages from './15-12-2026/Nested_Routes/Home_pages';
import Settings_pages from './15-12-2026/Nested_Routes/Settings_pages';
import Profile_pages from './15-12-2026/Nested_Routes/Profile_pages';
import Dashboard_pages from './15-12-2026/Nested_Routes/Dashboard_pages';
import Login_page from './15-12-2026/UseNavigate/Login_page';
import Profile_Data_pages from './15-12-2026/UseNavigate/Profile_Data_pages';
import User_page from './15-12-2026/UseNavigate/user_page';
import Login from './15-12-2026/Protected_Routes/Login';
import Protected_Route from './15-12-2026/Protected_Routes/Protected_Route';
import Admin_Dashboard from './15-12-2026/Protected_Routes/Admin_Dashboard';
import DashBoard from './15-12-2026/Protected_Routes/Protected_Route/DashBoard';
import Page_Login from './15-12-2026/Protected_Routes/Protected_Route/Page_Login';
import Protected_Board from './15-12-2026/Protected_Routes/Protected_Route/Protected_Board';
import HOME from './15-12-2026/404_Pages/HOME';
import About_service from './15-12-2026/404_Pages/About_service';
import Error_Page from './15-12-2026/404_Pages/Error_Page';
import Controlled_Components from './17-12-2026/Controlled_Components/Controlled_Components';
import Uncontrolled_Components from './17-12-2026/UnControlled_Components/Uncontrolled_Components';
import User_Registration_Handling from './17-12-2026/Form_Handling/User_Registration_Handling';
import User_Registration_Validation from './17-12-2026/Form_Validaton/User_Registration_Validation';
import Dynamic_Form_Field from './17-12-2026/Dynamic_Form_Field/Dynamic_Form_Field';
import User_Registration_form_Handling from './17-12-2026/Form_Handling/User_Registration_form_Handling';
import User_Registration_Form_validation from './17-12-2026/Form_Validaton/User_Registration_Form_validation';
import Dynamic_Form_Field_handling from './17-12-2026/Dynamic_Form_Field/Dynamic_Form_Field_handling';
import GET_Method from './18-12-2026/Fetch_API/GET_Method';
import Post_Method from './18-12-2026/Fetch_API/Post_Method';
import Put_Method from './18-12-2026/Fetch_API/Put_Method';
import Patch_Method from './18-12-2026/Fetch_API/Patch_Method';
import Delete_Method from "./18-12-2026/Fetch_API/Delete_Method"
import Get_API_Response from './18-12-2026/API_Response_Handling/Get_API_Response';
import Get_method_axios from './18-12-2026/Error_Handling/Get_method_axios';
import Post_method_axios from './18-12-2026/Error_Handling/Post_method_axios';
import Put_mathod_axios from './18-12-2026/Error_Handling/Put_mathod_axios';
import Delete_method_Axios from './18-12-2026/Error_Handling/Delete_method_Axios';
import Query_parameter from './18-12-2026/Query_parameter/Query_parameter';





function App() {
  return (
    <>
    <BrowserRouter>
       <nav>
       <NavLink to="/Home_Page">Home_Page</NavLink>{" || "}
       <NavLink to="/About_page">About_page</NavLink>{" || "}
       <NavLink to="/Service_page">Service_page</NavLink>{" || "}
       <NavLink to="/Maintain_display">Maintain_display</NavLink>{" || "}
       <NavLink to="/Dashboard_pages">Dashboard_pages</NavLink>{" || "}
       <NavLink to="/Login_Page" >Login_page</NavLink>{" || "}
       <NavLink to="/Login">Login</NavLink>{" || "}
       <NavLink to="/Admin_Dashboard">Admin_Dashboard</NavLink>{" || "}
       <NavLink to="/Page_Login">Page_Login</NavLink> {" || "}
       <NavLink to="Dashboard">DashBoard</NavLink> {" || "}
       <NavLink to="/HOME">HOME</NavLink>{" || "}
       <NavLink to="/About_service">About_service</NavLink>{" || "}
       <NavLink to="/Error_Page">Error_page</NavLink>{" || "}
       <NavLink to="/Controlled_Components">Controlled_Components</NavLink>{" || "}
       <NavLink to="/Uncontrolled_Components">Uncontrolled_Components</NavLink>{" || "}
       <NavLink to="/User_Registration_Handling">User_Registration_Handling</NavLink>{" || "}
       <NavLink to="/User_Registration_Validation">User_Registration_Validation</NavLink>{" || "}
       <NavLink to="/Dynamic_Form_Field">Dynamic_Form_Field</NavLink>{" || "}
       <NavLink to="/User_Registration_form_Handling">User_Registration_form_Handling</NavLink>{" || "}
       <NavLink to="/User_Registration_Form_validation">User_Registration_Form_validation</NavLink>{" || "}
       <NavLink to="/Dynamic_Form_Field_handling">Dynamic_Form_Field_handling</NavLink>{" || "}
       <NavLink to="/GET_Method">GET_Method</NavLink>{" || "}
       <NavLink to="/Post_Method">Post_Method</NavLink>{" || "}
       <NavLink to="/Put_Method">Put_method</NavLink>{" || "}
       <NavLink to="/Patch_Method">Patch_Method</NavLink>{" || "}
       <NavLink to="/Delete_Method">Delete_Method</NavLink> {" || "}
       <NavLink to="/Get_API_Response">Get_API_Response</NavLink>{" || "}
       <NavLink to="/Get_method_axios">Get_method_axios</NavLink>{" || "}
       <NavLink to="/Post_method_axios">Post_method_axios</NavLink>{" || "}
       <NavLink to="/Put_mathod_axios">Put_mathod_axios</NavLink>{" || "}
       <NavLink to="/Delete_method_Axios">Delete_method_Axios</NavLink>{" || "}
       <NavLink to="/Query_parameter">Query_parameter</NavLink>{" || "}




     

       </nav>
     <Routes>
      
      <Route path="/Home_Page" element={<Home_Page/>}/>
      <Route path="/About_page" element={<About_page/>}/>
      <Route path="/Service_page" element={<Service_page/>}/>
      <Route path="/Home_Display" element={<Home_Display/>}/>
      <Route path="/Maintain_display/:id" element={<Maintain_display/>}/>

      <Route path="/Home_pages" element={<Home_pages/>}/>
      <Route path="/Settings_pages" element={<Settings_pages/>}/>
      <Route path="/Profile_pages" element={<Profile_pages/>}/>
      <Route path="/Dashboard_pages" element={<Dashboard_pages/>}/>
      <Route path="/Login_page" element={<Login_page/>}/>
      <Route path="/Profile_Data_pages" element={<Profile_Data_pages/>}/>
      <Route path="/User_page" element={<User_page/>}/>
      <Route path="/Login" element={<Login/>}/>
      <Route path="/Admin_Dashboard" element={<Protected_Route><Admin_Dashboard/> </Protected_Route>}/>
      <Route path="/Page_Login" element={<Page_Login/>}/>
      <Route path="/DashBoard" element={<Protected_Board> <DashBoard/> </Protected_Board>}/>
      <Route path="/HOME" element={<HOME/>}/>
      <Route path="/About_service" element={<About_service/>}/>
      <Route path="*" element={<Error_Page/>}/>

      <Route path="/Controlled_Components" element={<Controlled_Components/>}/>
      <Route path="/Uncontrolled_Components" element={<Uncontrolled_Components/>}/>
      <Route path="/User_Registration_Handling" element={<User_Registration_Handling/>}/>
      <Route path="/User_Registration_Validation" element={<User_Registration_Validation/>}/>
      <Route path="/Dynamic_Form_Field" element={<Dynamic_Form_Field/>}/>
      <Route path="/User_Registration_form_Handling" element={<User_Registration_form_Handling/>}/>
      <Route path="/User_Registration_Form_validation" element={<User_Registration_Form_validation/>}/>
      <Route path="/Dynamic_Form_Field_handling" element={<Dynamic_Form_Field_handling/>}/>
      <Route path="/GET_Method" element={<GET_Method/>}/>
      <Route path="/Post_Method" element={<Post_Method/>}/>
      <Route path="Put_Method" element={<Put_Method/>}/>
      <Route path="/Patch_Method" element={<Patch_Method/>}/>
      <Route path="/Delete_Method" element={<Delete_Method/>}/>
      <Route path="/Get_API_Response" element={<Get_API_Response/>}/>
      <Route path="/Get_method_axios" element={<Get_method_axios/>}/>
      <Route path="/Post_method_axios" element={<Post_method_axios/>}/>
      <Route path="/Put_mathod_axios" element={<Put_mathod_axios/>}/>
      <Route path="/Delete_method_Axios" element={<Delete_method_Axios/>}/>
      <Route path="/Query_parameter" element={<Query_parameter/>}/>
      


     </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;