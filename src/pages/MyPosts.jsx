import React,{useState,useEffect} from 'react'
import appwriteService from '../appwrite/appconfig'
import { useNavigate } from 'react-router'
import { Query } from 'appwrite'
import { useSelector } from 'react-redux'
import { Container,Postcart } from '../component'

function MyPosts() {
    const [posts,setPosts]=useState([])
    const useData = useSelector((state)=>state.auth.userData)
    const navigate=useNavigate()


    useEffect(()=>{
        appwriteService.getPosts([Query.equal('userid',useData.$id)]).then((post)=>{
            if(post){
                setPosts(post.rows)
                
            }
        }).catch((err)=>{
            console.log("Error in my Post",err)
        })

    },[])
    
  return (posts.length>0) ? (
        <div className='w-full py-8'>
            <Container>
                <div className="flex flex-wrap">
                    {posts.map((post) => (
                        <div key={post.$id} className="w-1/4 p-3">
                            <Postcart {...post} />
                        </div>
                    ))}
                </div>
            </Container>
           
        </div>
    ):(
        <>
        <div className='font-bold text-2xl text-center'>
            NO Post Found
        </div>
        
        </>
    )
}

export default MyPosts