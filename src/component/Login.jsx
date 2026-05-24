import React,{useState,useEffect} from 'react'
import { set, useForm } from 'react-hook-form'
import { login as storelogin } from '../store/authSlice'
import {Link, useNavigate} from 'react-router-dom'
import authService from '../appwrite/auth'
import { useDispatch } from 'react-redux'
import { Button, Input, Logo} from './index'
import { shownoti } from '../store/notificationslice'


function Login() {
    const {register,handleSubmit} = useForm();
    const navigate = useNavigate();
    const [error,setError] = useState("");
    const dispatch = useDispatch();
    const login=async (data)=>{
        // console.log(data);
        setError("");
        try{
            const session =await authService.login(data.email, data.password)
            if(session){
                const userdata = await authService.getCurrentUser();
                // console.log("userdata",userdata)
               if(userdata){
                    dispatch(storelogin({userData:userdata}));
                    navigate('/')
                }
                  
            }
            dispatch(shownoti("login Successfully"))
        }catch(err){
            setError(err.message);
        }
    }
  return (
    <>
        <div className='w-2xl flex flex-col items-center justify-center border p-4 my-4 rounded-md'>
            <div>
                <Logo className='mx-auto my-4'/> 
            </div>
            <h2 className=' font-bold text-center'>Sigin to your account</h2>
            <p>Dont't have any account? <Link to="/signup" className='text-blue-500 hover:underline'>Sign up</Link></p>
           {error && <p className='text-red-500'>{error}</p>}
           <form onSubmit={handleSubmit(login)}>
                <div>
                    <Input 
                    label='Email'
                    type='text'
                     placeholder='Enter your email' 
                     className='my-4' 
                     {...register('email',{
                        required:true,
                        validate:{
                            matchPattern:(value)=>/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value) || "Invalid email address",
                        }
                        })}/>
                </div>
                <div>
                    <Input label='Password' type='password' placeholder='Enter your password' className='my-4'
                     {...register('password',{
                        required:true,
                    })}/>
                     
                </div>
                <Button type='submit' className='w-full hover:bg-blue-600'>Login</Button>
           </form>
        </div>
    </>
    
  )
}

export default Login