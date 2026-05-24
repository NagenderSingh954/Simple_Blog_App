import React, { useState, useEffect, use } from 'react'
import { Container } from '../component'
import { Postcart } from '../component'
import { Query } from 'appwrite'
import appwriteService from '../appwrite/appconfig'


function AllPost() {
    const [posts, setPosts] = useState([]);

    // useEffect(() => {
    //     const fetchPosts = async () => {
    //         try {
    //             const response = await appwriteService.getPosts();
    //             setPosts(response.documents);
    //         } catch (error) {
    //             console.error('Error fetching posts:', error);
    //         }   
    //     };

    //     fetchPosts();
    // }, []);
    useEffect(() => {
        
         appwriteService.getPosts([]).then((posts) => {
            if (posts) {
                setPosts(posts.rows);

            }

        }).catch((error) => {
            console.error('Error fetching posts in AllPost Component:', error);
        });
    },[])
//    console.log(posts.rows)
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

export default AllPost