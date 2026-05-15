import { useDispatch } from "react-redux";
import React from 'react'
import authService from "../appwrite/auth";
import { logout } from "../store/authSlice";
function Logout() {
  const dispatch = useDispatch();
  const handleLogout = () => {
    
    authService.logout()
    .then(()=>{
      dispatch(logout())
    })
  }
  return (
    <button className="px-6 py-2 bg-transparent cursor-pointer text-white hover:bg-blue-200" onClick={handleLogout}>
      Logout
    </button>
  )
}

export default Logout    