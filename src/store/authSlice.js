import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    // islogin:false,
    status:false,
    userData:null
}

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        login:(state,action)=>{
            state.status = true;
            state.userData = action.payload.userData;   // userData is the key in payload which we will pass while dispatching the  action even we can write action.payload directly but to make it more readable we are using userData as key in payload
        },
        logout:(state,action)=>{
            state.status = false;
            state.userData = null;
        }
    }
})
export const {login,logout} = authSlice.actions;
export default authSlice.reducer;