import { useState, useEffect, useRef } from 'react'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import blogService from './services/blogs'
import loginService from './services/login'
//5.4
const NotificationBanner = ({message, type}) => {
  if (message === null) {
    return null
  }
  const notificationStyle = {
    color: type === 'error' ? 'red': 'green',
    background: 'lightgrey',
    fontSize: 20,
    borderStyle: 'solid',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10
  }
  return (
    <div style={notificationStyle}>{message}</div>
  )
}

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [infoMessage, setInfoMessage] = useState(null)
  const [messageType, setMessageType] = useState('success')
  const blogFormRef = useRef
  const showNotification = (message, type = 'success') => {
    setInfoMessage(message)
    setMessageType(type)
    setTimeout(() => {
      setInfoMessage(null)
    }, 5000)
  }

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )  
  }, [])
  
  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])
  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({username, password})
      window.localStorage.setItem('loggedBlogAppUser' , JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      showNotification(`Welcome back, ${user.name}`)
    } catch {
      showNotification('Wrong username or password', 'error')
    }
  }
  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogAppUser')
    setUser(null)
  }
  const handleAddBlog = async (blogObject) => {
    try {
      const returnedBlog = await blogService.create(blogObject)
      setBlogs(blogs.concat(returnedBlog))
      blogFormRef.current.toggleVisibility()
      showNotification(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`, 'success')
    } catch {
      showNotification('failed to create blog, please fill out all fields', 'error')
    }
  }
  const handleLike = async (id, blogObject) => {
    try{
      const updatedBlog = await blogService.update(id, blogObject)
      setBlogs(blogs.map(blog => blog.id === id ? updatedBlog: blog))
    } catch {
      showNotification('Failed to update likes counter', 'error')
    }
  }
  const handleDelete = async (blog) => {
    const confirmDelete = window.confirm(`Remove blog "${blog.title}" by {blog.author}?`)
    if (confirmDelete) {
      try {
        await blogService.remove(blog.id)
        
      } catch {
        showNotification('Fail to delete')

      }
    }
  }
  if (user === null) {
    return (
      <div>
        <h2>Log in to application</h2>
        <Notification message={infoMessage} type={messageType} />
        <form onSubmit={handleLogin}>
          <div>
            username
            <input
            type='text'
            value={username}
            name='Username'
            onChange={({target}) => setUsername(target.value)}/>
          </div>
          <div>
            password
            <input
            type='password'
            value={password}
            name='Password'
            onChange={({target}) => setPassword(target.value)}/>
          </div>
          <button type='submit'>login</button>
        </form>
      </div>
    )
  }
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)
  return (
    <div>
      <h2>blogs</h2>
      <Notification message={infoMessage} type={messageType} />
      <p>{user.name} logged in
      <button onClick={handleLogout}>logout</button>
      </p>
      <Togglable buttonLabel ='create new blog' ref={blogFormRef}>
        <BlogForm createBlog={handleAddBlog} />    
          </Togglable>
          < div style={{marginTop: 29}}>
      {sortedBlogs.map(blog => (
        <Blog key={blog.id}
        blog={blog}
        handleLike={handleLike}
        handleDelete={handleDelete}
        currentUser={user}/>
      ))}
    </div>
    </div>
  )
}

export default App