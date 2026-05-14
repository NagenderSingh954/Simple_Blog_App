import { useEffect, useState } from 'react'
import './App.css'
import { Provider, useDispatch } from 'react-redux';
import  authService  from './appwrite/auth';
import { login, logout } from './store/authSlice';
function App() {
  // console.log(import.meta.env.VITE_PROJECT_ID) //ACCESING ENV VARIABLES WITH VITE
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
  <div> <h1>hgsdhf</h1>
  </div>

  ):null;
}

export default App
