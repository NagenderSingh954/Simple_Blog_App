import React from 'react'
import { Container, Postform } from '../component'
import appwriteService from '../appwrite/appconfig'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { useNavigate } from 'react-router'



function EditPost() {
    const [post, setPost] = useState([])
    const { slug } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post)=>{
                if (post){
                    setPost(post)
                }
                
        })
            
        }else{
            navigate('/')
        }

    }, [slug, navigate])

    return post ? (
        <div className='py-8'>
            <Container>
                <Postform post={post}/>
            </Container>
        </div>
    ):null
}

export default EditPost