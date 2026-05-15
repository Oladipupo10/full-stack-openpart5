import {test, expect, vi} from 'vitest'
/**
 * @jest-environment jsdom
 */
import '@testing-library/jest-dom/vitest'
import { render } from "@testing-library/react"
import BlogForm from "./BlogForm"
import userEvent from "@testing-library/user-event";
    test('<BlogForm /> calls the event handler with the right details  when a new blog is created ', async () => {
         const createBlog = vi.fn()

        const component = render(<BlogForm createBlog={createBlog} />)
        const newBlog = {
            title: 'Testing React',
            author: 'Test Chris',
            url: 'http://testing.com'
        }
        const user = userEvent.setup()
        const titleInput = component.container.querySelector('#title')
        const authorInput = component.container.querySelector('#author')
        const urlInput = component.container.querySelector('#url')
        const createButton = component.getByText('create')
        await user.type(titleInput, newBlog .title)
        await user.type(authorInput, newBlog. author)
        await user.type(urlInput, newBlog.url)
        await user.click(createButton)
        expect(createBlog.mock.calls).toHaveLength(1)
        expect(createBlog.mock.calls[0][0]).toEqual(newBlog)
    })