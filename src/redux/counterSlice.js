import { createSlice } from "@reduxjs/toolkit"
 const counterSlice = createSlice ({
    name : 'counter',
    initialState:{
        count:0
    },
    reducers:{
        // actionname : function
        increment:(state)=>{
            state.count += 1
        },
        decrement:(state)=>{
            state.count -= 1
        },
        reset:(state)=>{
            return {...state,count:0}
        },
        incrementByAmount:(state,counterAction)=>{
            state.count += counterAction.payload
        }

    }
 })

  export const {increment, decrement, reset, incrementByAmount} = counterSlice.actions
  export default counterSlice.reducer


