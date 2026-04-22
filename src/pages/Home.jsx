import React, { useState, useEffect } from 'react'
import data_base_service from '../appwrite/dataBaseService'
import Container from '../components/container'
import PostCard from '../components/PostCard'

const Home = () => {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        data_base_service.getPosts().then(posts => {
            if (posts) {
                setPosts(posts.rows)
            }
        })
    }, [])

    if (posts.length === 0) {
        return (
            <div className='w-full py-8 mt-4 text-center'>
                <Container>
                    <div className='flex flex-wrap'>
                        <div className='p-2 w-full'>
                            <h1 className='text-2xl font-bold cursor-default hover:text-gray-500'>
                                Login to read post
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {
                        posts.map(post => (
                            <div key={post.$id} className='p-2 w-1/4'>
                                <PostCard post={post} />
                            </div>
                        ))
                    }
                </div>
            </Container>
        </div>
    )
}

export default Home