import { useEffect, useState } from 'react'
import './App.css'
import { Provider, useDispatch } from 'react-redux';
import  authService  from './appwrite/auth';
import { login, logout } from './store/authSlice';
import {Button, Footer, Navbar,Login,Signup} from './component/index';
import Input from './component/Input';
import Select from './component/Select';
import Postcart from './component/Postcart';
import Logout from './component/Logout';
import Postform from './component/post-form/Postform';
import { Outlet } from 'react-router';
import Sidebar from './component/Sidebar';
function App() {
  // console.log(import.meta.env.VITE_PROJECT_ID) //ACCESING ENV VARIABLES WITH VITE
  // const [userData,setUserData] = useState("");
  const [loading,setLoading] = useState(false);
  const dispatch = useDispatch();
  useEffect(()=>{
    authService.getCurrentUser()
    .then((userData)=>{
      if(userData){
      dispatch(login({userData}))       // dispatching the login action with userData as payload to update the auth state in redux store
      }else{
        dispatch(logout())
      } 
       
    }).finally(()=>{
      setLoading(false);
    })
  },[])
  return !loading ?(
  <div className='min-h-screen flex flex-col'> 
    <Navbar/>
    <Sidebar/>
   
    <Outlet/>

    <Footer/>
  
  </div>

  ):null;
}

export default App
