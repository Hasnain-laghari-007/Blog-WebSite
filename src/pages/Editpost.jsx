import { useState, useEffect } from 'react'
import PostForm from '../components/PostForm'
import Container from '../components/container'
import { useNavigate, useParams } from 'react-router-dom'
import data_base_service from '../appwrite/dataBaseService'

const Editpost = () => {
    const [post, setPost] = useState(null)
    const { slug } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (slug) {
            data_base_service.getPost(slug)
                .then(post => {
                    if (post) setPost(post)
                })
                .catch(err => console.log(err))
        }
        else navigate('/')
    }, [slug, navigate])

    return post ?
        <div className='py-8'>
            <Container>
                <PostForm post={post} />
            </Container>
        </div>
        : null
}

export default Editpost