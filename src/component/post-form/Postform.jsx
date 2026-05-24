import React, { use, useCallback, useEffect } from 'react'
import { set, useForm } from 'react-hook-form'
import { Button, Input, Select, Rte } from '../index'
import { useDispatch, useSelector } from 'react-redux'
import appwriteService from '../../appwrite/appconfig'
import { useNavigate } from 'react-router-dom'
import { shownoti } from '../../store/notificationslice'


function Postform({ post }) {
    console.log('hello')
    const navigate = useNavigate();
    const dispatch=useDispatch()
    const userData = useSelector((state) => state.auth.userData);
    // console.log(userData.name)
    const { register, handleSubmit, watch, setValue, control, getValues, reset} = useForm({
        defaultValues: {    
            title: post?.title || '',
            slug: post?.slug || '',
            content: post?.content || '',
            status: post?.status || 'active'
        }
    });
    const submit = async (data) => {
        console.log(data)
        if (post) {
            console.log(post)
            const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;
            if (file) {
                appwriteService.deleteFile(post.featuredImage)
            }
            const dbPost = await appwriteService.updatePost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : undefined,
            })
            if (dbPost) {
                 dispatch(shownoti("Post Updated Successfully"))
                navigate(`/post/${dbPost.$id}`)
            }
        } else {

            const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;

            if (file) {

                const fileId = file.$id

                data.featuredImage = fileId
                const dbPost = await appwriteService.createPost({
                    ...data,
                    userName: userData.name,
                    userId: userData.$id,
                    
                });

                if (dbPost) {
                    dispatch(shownoti("Post Uploaded Successfully"))
                    navigate(`/post/${dbPost.$id}`)
                }

            } else {
                console.log('PostForm :: newPost error')
            }
            // if (dbPost) {
            //     navigate(`/post/${dbPost.$id}`)
            // }
        }
    }

    const slugTransform = useCallback((value) => {
        if (value && typeof value === 'string') return value.trim().toLowerCase().replace(/[^\w\s-]/g, '') // remove special chars
            .replace(/\s+/g, '-');
        return ""
    })
    useEffect(() => {
        const subscription = watch((value, { name }) => {
           if (name === 'title') {
           setValue('slug', slugTransform(value.title, { shoudValidate: true }))
        }
        });
         return () => subscription.unsubscribe(); 
    }, [watch, slugTransform, setValue])
    useEffect(() => {
        if (post) {
            reset({
                title: post.title || '',
                slug: post.$id || '',
                content: post.content || '',
                status: post.status || 'active'
            });
        }
    }, [post, reset]);
    return (
        <>
            <form onSubmit={handleSubmit(submit)} className='w-2xl flex flex-col items-center justify-center border p-4 my-4 rounded-md'>
                <div className='w-2/3 px-2'>
                    <Input label='Title' placeholder='Enter post title' className='my-4' {...register('title', { required: true })} />
                    <Input
                        label='Slug'
                        placeholder='Enter post slug'
                        className='my-4'
                        {...register('slug', {
                            required: true,
                            pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/
                        })}
                        onInput={(e) => {
                            setValue(
                                'slug',
                                slugTransform(e.currentTarget.value),
                                { shouldValidate: true }
                            )
                        }}
                    />
                    <Rte label='Content' control={control} name='content' defaultValue={getValues('content')} />
                </div>
                <div>
                    <Input label='Featured Image' type='file' accept='image/*' placeholder='Upload featured image' className='my-4' {...register('image', { required: !post })} />
                    {post && (
                        <div className='w-full mb-4'>
                            <img src={appwriteService.gettingFileView(post.featuredImage)} alt={post.title} className='w-full h-full object-cover' />
                        </div>)}
                    <Select label='Status' options={['active', 'inactive']} className='my-4' {...register('status', { required: true })} />
                    <Button type='submit' bgColor={post ? 'bg-green-500' : 'bg-blue-500'} className='w-full hover:bg-blue-600'>{post ? 'Update Post' : 'Create Post'}</Button>
                </div>
            </form>

        </>
    )
}

export default Postform