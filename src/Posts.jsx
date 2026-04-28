import React, { use, useEffect, useState } from "react";

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [newPost, setNewPost] = useState({ title: "", body: "", userId: 1 });

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setPosts(data);
    }
    fetchData();
  }, []);

  const handleAddPost = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          body: JSON.stringify(newPost),
          headers: {
            "Content-type": "application/json; charset=UTF-8",
          },
        },
      );
      if (!response.ok) throw new Error("Failed to add post");
      const data = await response.json();

      // JSONPlaceholder doesn't actually save, so we manually add to local state
      // It returns id: 101 for every new post
      const postWithId = { ...data, id: Date.now() };
      setPosts([postWithId, ...posts]);
      setNewPost({ title: "", body: "", userId: 1 });
      setShowForm(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeletePost = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resource?"))
      return;

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "DELETE",
        },
      );
      if (!response.ok) throw new Error("Failed to delete post");

      setPosts(posts.filter((post) => post.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="glass-container">
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2rem",
        }}
      >
        <div>
          <h1 style={{ marginBottom: "0.5rem" }}>Post Manager</h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Manage your resources with elegance and ease.
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close Form" : "Add New Post"}
        </button>
      </header>

      {showForm && (
        <form
          onSubmit={handleAddPost}
          style={{ marginBottom: "2rem", animation: "fadeIn 0.4s ease" }}
        >
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              placeholder="Enter post title"
              value={newPost.title}
              onChange={(e) =>
                setNewPost({ ...newPost, title: e.target.value })
              }
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="body">Content</label>
            <textarea
              id="body"
              rows="4"
              placeholder="Enter post content"
              value={newPost.body}
              onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%" }}
          >
            Publish Post
          </button>
        </form>
      )}

      {
        //   loading ? (
        //     <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        //       <div className="spinner"></div>
        //     </div>
        //   ) :

        //   error ? (
        //     <div style={{ color: 'var(--danger)', textAlign: 'center', padding: '2rem' }}>
        //       Error: {error}
        //     </div>
        //   ) :

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Content Snippet</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td style={{ color: "var(--text-dim)", fontWeight: 600 }}>
                    {post.id}
                  </td>
                  <td style={{ fontWeight: 500 }}>{post.title}</td>
                  <td style={{ color: "var(--text-secondary)" }}>
                    {post.body.length > 60
                      ? `${post.body.substring(0, 60)}...`
                      : post.body}
                  </td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeletePost(post.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      }

      <footer
        style={{
          marginTop: "2rem",
          textAlign: "center",
          color: "var(--text-dim)",
          fontSize: "0.875rem",
        }}
      >
        Powered by JSONPlaceholder API • Developed with Antigravity
      </footer>
    </div>
  );
};

export default Posts;
