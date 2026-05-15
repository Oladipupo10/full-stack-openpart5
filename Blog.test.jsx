
// @vitest-environment jsdom
import {test, expect, vi, describe, beforeEach} from 'vitest'
import '@testing-library/jest-dom/vitest'
import { render, screen, cleanup} from '@testing-library/react'
import userEvent from '@testing-library/user-event';
import Blog from './Blog';
describe('<Blog />', () => {
let component
const blog = {
    title: 'React Testing',
    author: 'Matti Luukkainen',
    url: 'https://chrisdebby.com',
    likes: 5,
    user: { 
      username: 'mluukkai',
      name: 'Matti Luukkainen',
      id: '4444'
     }
      }
      const user = {
        username: 'christopher',
        name: 'oladipo'
      }
      const updateLikesMock = vi.fn()
      const deleteBlogMock = vi.fn()
  beforeEach(() => {
    cleanup()
    component = render(<Blog blog={blog} updateLikes={updateLikesMock} user={user} deleteBlog={deleteBlogMock}/>)
  })
  test('5.13renders title and author but not url or likes by', () => {
    expect(component.container).toHaveTextContent(blog.author)
    expect(component.container).not.toHaveTextContent(blog.url)

    
    expect(component.container).not.toHaveTextContent(blog.likes)
  });
  test('shows url and likes when view button is clicked', async () => {
    
    const  viewButton = screen.getAllByText('view')
    await userEvent.click(viewButton[0])
    expect(component.container).toHaveTextContent(blog.url)
    expect(component.container).toHaveTextContent(blog.likes)
    expect(component.container).toHaveTextContent(blog.user.name)
  });
  test('clicking the like button twice calls the event handler twice', async () => {
    const user = userEvent.setup()
    const viewButton = screen.getByText('view')
    await user.click(viewButton)
    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)
    expect(updateLikesMock.mock.calls).toHaveLength(2)
   })
 })  