
//step  1 : first to install ReduxToolkit 
//step  2 : create  createSlice  it will objext

import { createSlice } from "@reduxjs/toolkit";

const counterSlice=createSlice({

    name:"counter",
    initialState:{
        count:0
    },
    reducers:{
        increment:(state)=>{
           state.count +=1;
        },
        decrement:(state)=>{
            state.count-=1;
        },
        reset:(state)=>{
            state.count=0;
        }
    }
});
    export const{increment,decrement,reset}=counterSlice.actions;

export default counterSlice.reducer;