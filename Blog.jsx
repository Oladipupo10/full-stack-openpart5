import { useState } from 'react'
import PropTypes from 'prop-types'
const Blog = (props) => {
  const [visible , setVisible] = useState(false)
  const label = visible ? 'hide' : 'view'
  
  const toggleVisibility = () => {
    setVisible(!visible)
  }
  const handleDelete = () => {
    if (window.confirm(`Remove blog ${props.blog.title} by ${props.blog.author}?`)) {
      props.deleteBlog(props.blog)
    }
  }
  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 4,
    border: 'solid',
    borderWidth : 1,
    marginBottom: 5
  }
  const handleLike = () => {
    const blogObject  = {
      user:props. blog.user?.id || props.blog.user,
      likes:props.blog.likes + 1,
      author:props.blog.author,
      title:props.blog.title,
      url: props.blog.url

    } 
    props.updateLikes(props.blog.id, blogObject )
  }
  const showDeleteButton =
  props.blog.user &&
  props.user &&
  props.blog.user.username === props.user.username
    return (
    <div style={blogStyle} className="blog">
      <div className='blog-compact'>
        {props.blog.title} {props.blog.author}{''}
        <button onClick={toggleVisibility}>{label}</button>
      </div>
      {visible && (
        <div className='blog-details'>
          <p className='blog-url'>
          <a href={props.blog.url} target='_blank' rel='noopener noreferrer'>
          {props.blog.url}
          </a>
          </p>
            <p className='blog-likes'>
            likes {props.blog.likes}
            <button onClick={handleLike}>like</button>
            </p>
            <p className='blog-user'>
              {props.blog.user && (props.blog.user.name || props.blog.user.username)}
              </p>
              {showDeleteButton && (
                <button
                style={{backgroundColor: '#ff4d4d', color: 'white', borderRadius: '3px', cursor: 'pointer'}}
                onClick={handleDelete}>remove</button>
              
          )}
      </div>
      )}
      </div>
      )
    }
    Blog.PropTypes = {
      blog: PropTypes.shape({
        id: PropTypes.string,
        title: PropTypes.string.isRequired,
        author: PropTypes.string.isRequired,
        url: PropTypes.string.isRequired,
        likes: PropTypes.number.isRequired,
        user: PropTypes.object
      }).isRequired,
      updateLikes: PropTypes.func.isRequired,
      deleteBlog: PropTypes.func.isRequired,
      user: PropTypes.object
    }  
  export default Blog