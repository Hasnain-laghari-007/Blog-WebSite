import data_base_service from '../appwrite/dataBaseService'
import { Link } from 'react-router-dom'

    const PostCard = ({ post }) => {
        const { $id, title, featuredImage } = post;
        return (
            <Link to={`/post/${$id}`}>
                <div className='w-full bg-gray-100 rounded-xl p-4'>
                    <div className='w-full justify-center mb-4'>
                        <img src={data_base_service.FilePreview(featuredImage)}
                            alt={title}
                            className='rounded-xl' />
                    </div>
                    <h2 className='text-xl font-bold'>
                        {title}
                    </h2>
                </div>
            </Link>
        )
    }

    export default PostCard