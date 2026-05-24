import React from 'react'
import { useEffect, useState } from 'react'
import appwriteService from '../appwrite/appconfig'
import { Container, Postcart } from '../component'

function Home() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        appwriteService.getPosts([]).then((post) => {
            if (post) {
                setPosts(post.rows)
                
            }
        })
    }, [])
    // if (posts.length > 0) {                      //this methpd also work but as per the video we follow the below method 
    //     return (
    //         <div>Home</div>
    //     )
    // }else{
    //     <div className='w-full py-8 px-4 text-center'>
    //     <Container>
    //         <div className='flex text-center'>
    //             <h1 className='text-2xl font-bold'>
    //                 Please Login to see all posts
    //             </h1>

    //         </div>
    //     </Container>
    //     </div>
    // }

    if(posts.length <=0){
        return(
        <div className='w-full py-8 px-4 text-center'>
         <Container>
             <div className='flex text-center'>
                 <h1 className='text-2xl font-bold hover:text-gray-800'>
                     Please Login to see all posts
                 </h1>

             </div>
         </Container>
        </div>)
    }
    return(
        <>
        
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((e)=>(
                      
                        <div key={e.$id} className='p-2 w-1/4 max-md:w-1/2 max-sm:w-90 h-fit'>
                            <Postcart {...e} />
                           
                        </div>
                      
                         
                        
                        
                        
                    ))}
                    
                </div>
                
            </Container>
        </div>
        </>
    )

}

export default Home