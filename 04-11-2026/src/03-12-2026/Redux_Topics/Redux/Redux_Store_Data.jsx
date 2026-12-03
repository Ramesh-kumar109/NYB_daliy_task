
//step--3

import { configureStore } from "@reduxjs/toolkit";
import Create_Reducer from "./Create_Reducer";   
const Store = configureStore({
    reducer:{
        counter:Create_Reducer
    }
});
export default Store;
