//step:2

import { createSlice } from "@reduxjs/toolkit";

const initialState={count:0};
const Create_Reducer=createSlice({
      name:"counter",
      initialState,

      reducers:{
        increment:(state)=>{
            state.count=state.count+1;
        },
        decrement:(state)=>{
            state.count=state.count-1;
      },
      reset:(state)=>{
        state.count=0
      }
      }
})

export const {increment,decrement,reset}=Create_Reducer.actions;
export default Create_Reducer.reducer;