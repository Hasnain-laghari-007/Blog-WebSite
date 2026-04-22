import React, { useState,useEffect } from 'react'
import data_base_service from '../appwrite/dataBaseService'
import PostCard from '../components/PostCard'
import ContainerComponent from '../components/Container'

const Allposts = () => {
    const [posts, setPosts] = useState([])
    useEffect(() => {}, [])
    data_base_service.getPosts([]).then(posts => {
        if (posts?.rows){
            setPosts(posts.rows)
        }
    })
    .catch(err => console.log(err))

    return (
        <div className='w-full py-8'>
            <ContainerComponent>
                <div className='flex flex-wrap'>
                    {
                        posts.map(post => (
                            <div key={post.$id} className='p-2 w-1/4'>
                                <PostCard post = {post} />
                            </div>
                        ))
                    }
                </div>
            </ContainerComponent>
        </div>
    )
}

export default Allposts