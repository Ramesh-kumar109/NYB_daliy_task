// stp-2 create  configureStore  which is used to centerlized store the data for accessing the update states 

import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./CounterSlice"
const Stores=configureStore({
      reducer:{
      counter:counterReducer
      }
});

export default Stores; 