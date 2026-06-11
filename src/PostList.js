import React from 'react'
import { useSelector } from 'react-redux'

// const mapStateToProps = state => {
//     return {
//         posts: state.posts
//     }
// }
const PostList = (props) => {
    const posts = useSelector(state => state.posts)
    return (
        <div>
            {posts.map((post) => <div id={post.id}>
                <h1>{post.title}</h1>
                <p>{post.content}</p>
            </div>)}
        </div>
    )
}
export default PostList
// export default connect(mapStateToProps)(PostList)