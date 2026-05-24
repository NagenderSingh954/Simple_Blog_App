import { useDispatch, useSelector } from "react-redux";
import React, { useState } from 'react'
import authService from "../appwrite/auth";
import { useNavigate } from "react-router";
import { logout } from "../store/authSlice";
import Sidebar from "./Sidebar";
import { shownoti } from "../store/notificationslice";

function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // const [show,setShow]=useState(false)
  
  const handleLogout = () => {
    
    authService.logout()
    .then(()=>{
      dispatch(logout())
      dispatch(shownoti('logout successfulyy'))
      navigate("/")

    })
  }
  return (
    <>
    <button className="bg-transparent cursor-pointer text-white hover:text-blue-500" onClick={handleLogout}>
      Logout
    </button>
  
    </>
  )
}

export default Logout    