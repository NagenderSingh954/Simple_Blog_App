import { useEffect, useState } from 'react'
import './App.css'
import { Provider, useDispatch } from 'react-redux';
import  authService  from './appwrite/auth';
import { login, logout } from './store/authSlice';
import {Button, Footer, Navbar,Login,Signup} from './component/index';
import Input from './component/Input';
import Select from './component/Select';
import Postcart from './component/Postcart';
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
  <div> 
    <Navbar/>
    
    <Input label='Your Name' placeholder='Enter your name' className='my-4' /*value={userData} onChange={(e) => setUserData(e.target.value)} *//>
    <Select label='Select your country' options={['INDIA', 'USA', 'UK']} className='my-4'/>
    <Button onClick={()=>alert('Button Clicked')} className='hover:bg-blue-600'>Click Me</Button>
    <Login/>
    <Signup/>
    <Footer/>
  
  </div>

  ):null;
}

export default App
