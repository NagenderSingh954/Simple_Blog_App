import { createSlice } from "@reduxjs/toolkit";
const initialState={
    show:false,
    msg:''
}
const notificationslice =createSlice({
    name:'notification',
    initialState,
    reducers:{
        shownoti:(state,action)=>{
            state.show=true
            state.msg=action.payload

        },
        hidenoti:(state,action)=>{
            state.show=false
            state.msg=''

        }
    }
})

export const {shownoti,hidenoti}=notificationslice.actions
export default notificationslice.reducer
