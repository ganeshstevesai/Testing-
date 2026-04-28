// Posts.test.jsx
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, test, vi } from "vitest"
import App from "../App";

global.fetch = vi.fn()

describe("Posts Integration Tests", () => {

  beforeEach(() => {
    fetch.mockClear()
  })

  // ✅ FETCH POSTS
  test("fetches and displays first 10 posts", async () => {
    const mockPosts = Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      title: `Post ${i + 1}`,
      body: "Body"
    }))

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockPosts
    })

    render(<App />)

    // Should render only first 10
    expect(await screen.findByText("Post 1")).toBeInTheDocument()
    expect(screen.getByText("Post 10")).toBeInTheDocument()

    // Should NOT render beyond 10
    expect(screen.queryByText("Post 11")).not.toBeInTheDocument()

    expect(fetch).toHaveBeenCalledWith(
      "https://jsonplaceholder.typicode.com/posts"
    )
  })

  // ✅ CREATE POST
  test("creates a new post and updates UI", async () => {
    // Initial fetch
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => []
    })

    // POST response
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        title: "New Post",
        body: "New Body",
        userId: 1
      })
    })

    render(<App />)

    // 1️⃣ Open the form first
    await userEvent.click(screen.getByText(/Add New Post/i))


    // Fill form

    await userEvent.type(
      screen.getByLabelText(/title/i),
      "New Post"
    )

    await userEvent.type(
      screen.getByLabelText(/content/i),
      "New Body"
    )

    await userEvent.click(screen.getByText(/Publish Post/i))

    // Check UI update
    await waitFor(() => {
      expect(screen.getByText("New Post")).toBeInTheDocument()
    })

    // Check POST API call
    expect(fetch).toHaveBeenCalledWith(
      "https://jsonplaceholder.typicode.com/posts",
      expect.objectContaining({
        method: "POST"
      })
    )
  })

  // ✅ DELETE POST
  test("deletes a post from UI after confirmation", async () => {
    const mockPosts = [
      { id: 1, title: "Post 1" },
      { id: 2, title: "Post 2" }
    ]

    // Initial fetch
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockPosts
    })

    // DELETE response
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({})
    })

    // Mock confirm dialog
    vi.spyOn(window, "confirm").mockReturnValue(true)

    render(<App />)

    expect(await screen.findByText("Post 1")).toBeInTheDocument()

    const deleteButtons = screen.getAllByText(/delete/i)

    await userEvent.click(deleteButtons[0])

    // Wait for removal
    await waitFor(() => {
      expect(screen.queryByText("Post 1")).not.toBeInTheDocument()
    })

    // Check DELETE API call
    expect(fetch).toHaveBeenCalledWith(
      "https://jsonplaceholder.typicode.com/posts/1",
      expect.objectContaining({
        method: "DELETE"
      })
    )
  })
})