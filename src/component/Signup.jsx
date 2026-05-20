import React,{useState,useEffect} from 'react'
import { set, useForm } from 'react-hook-form'
import { login as storelogin } from '../store/authSlice'
import {Link, useNavigate} from 'react-router-dom'
import authService from '../appwrite/auth'
import { useDispatch } from 'react-redux'
import { Button, Input, Logo} from './index'

function Signup() {
    const {register,handleSubmit} = useForm();
    const navigate = useNavigate();
    const [error,setError] = useState("");
    const dispatch = useDispatch();
    const signup=async (data)=>{
        setError("");
        try{
            const session = await authService.createAccount(data.email, data.password, data.name)
            if(session){
                const userdata = await authService.getCurrentUser();

               if(userdata){
                    dispatch(storelogin({userData:userdata}));
                    navigate('/')
                }
            }
        } catch (err) {
            setError(err.message);
        }
    }
  return (
    <>
        <div className='w-2xl flex flex-col items-center justify-center border p-4 my-4 rounded-md'>
            <div>
                <Logo className='mx-auto my-4'/> 
            </div>
            <h2 className=' font-bold text-center'>Create an account</h2>
            <p>Already have an account? <Link to="/login" className='text-blue-500 hover:underline'>Login</Link></p>
           {error && <p className='text-red-500'>{error}</p>}
           <form onSubmit={handleSubmit(signup)}>
                <div>
                    <Input 
                    label='Name'
                    type='text'
                     placeholder='Enter your name' 
                     className='my-4' 
                     {...register('name',{
                        required:true,
                        })}/>
                </div>
                <div>
                    <Input 
                    label='Email'
                    type='email'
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
                    <Input label='Password' type='password' placeholder='Enter your password' className='my-4' {...register('password',{
                        required:true,
                    })}/>
                     
                </div>
                <Button type='submit' className='w-full hover:bg-blue-600'>Create Account</Button>
           </form>
        </div>
    </>
    
  )
}

export default Signup