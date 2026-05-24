import React from 'react'
import { useState,useEffect } from 'react'
import appwriteService from '../appwrite/appconfig'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate,Link,useParams} from 'react-router'
import parse from 'html-react-parser'
import { Button,Container } from '../component'


function Post() {
    const [post,setPost]=useState(null)
    const {slug}=useParams()
    const navigate=useNavigate()
    const userData=useSelector((state)=>state.auth.userData)
    const dispatch=useDispatch()

    const isAuth= post && userData ? post.userid===userData.$id:false;
   
    
    useEffect(()=>{
        if(slug){
            appwriteService.getPost(slug).then((posts)=>{
            if(posts){
                setPost(posts)
               
            }else{
                navigate('/')
            }
        })
        }else{
            navigate('/')
        }
         
    },[slug,navigate])

    const deletePost =()=>{
        appwriteService.deletePost(post.$id).then((status)=>{
            if(status){
                appwriteService.deleteFile(post.featuredImage);
                 dispatch(shownoti("Post Deleted Successfully"))
                navigate('/')
            }
        });
    };
    console.log("post=",post)
    console.log("userdata=",userData)
  return post ? (
    <div className='py-8  '>
       <div className='px-8 '>
            <div className='w-100 float-left p-2 mb-4 rounded-md  mr-4'>
                <img
                    src={appwriteService.gettingFileView(post.featuredImage)}
                    alt={post.title}
                    className='rounded-xl'
                />
                {isAuth && (
                    <div className=' right-6 top-6 justify-between mt-3.5'> 
                        <Link to={`/edit-post/${post.$id}`}>
                         <Button 
                         bgColor='bg-blue-700'
                         className='mr-3'
                         >
                            Edit
                         </Button>
                        </Link>
                        <Button 
                         bgColor='bg-red-500'
                         className='mr-3'
                         onClick={deletePost}
                         >
                        Delete
                         </Button>
                    </div>
                )}
            </div>
            <div className=''>
            <div className='w-full mb-1 '>
                <h1 className='text-2xl font-bold '>{post.title}</h1>
            </div>
            <div className='browser-css px-3 '>
                {parse(post.content)}
            </div></div>
        </div>
    </div>
  ):null
};

export default Post