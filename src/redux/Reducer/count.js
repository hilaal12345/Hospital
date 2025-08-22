import { createSlice } from "@reduxjs/toolkit";

const counterSlice=createSlice({
          name:"newCounter",
          initialState:{
                    order:0
          },
          reducer:{
                    increment:(state)=>{
                              state.item+1
                    },
          }
})
export const{increment}=counterSlice.actions
export default counterSlice.reducer