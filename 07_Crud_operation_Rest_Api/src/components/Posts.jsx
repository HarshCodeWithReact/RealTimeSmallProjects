import React, { useEffect, useState } from "react";
import { getPosts, createPost, updatePost, deletePost } from "../api/PostApi";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  // READ - get posts
  const fetchPosts = async () => {
    try {
      const res = await getPosts();
      setPosts(res.data); // sirf 6 post dikhane ke liye
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // CREATE
  const handleAdd = async () => {
    if (!title || !body) return;
    const newPost = { title, body, userId: 1 };
    try {
      const res = await createPost(newPost);
      setPosts([res.data, ...posts]);
      setTitle("");
      setBody("");
    } catch (err) {
      console.error("Error creating post:", err);
    }
  };

  // UPDATE
  const handleUpdate = async (id) => {
    const updatedPost = { title, body, userId: 1 };
    try {
      const res = await updatePost(id, updatedPost);
      setPosts(posts.map((p) => (p.id === id ? res.data : p)));
      setTitle("");
      setBody("");
      setEditId(null);
    } catch (err) {
      console.error("Error updating post:", err);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts(posts.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error deleting post:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <h1 className="text-2xl font-bold text-center text-white mb-6">
        CRUD with API
      </h1>

      {/* Input Form */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-72 px-4 py-2 rounded-md border border-gray-600 bg-gray-800 text-white"
        />
        <input
          type="text"
          placeholder="Enter body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-72 px-4 py-2 rounded-md border border-gray-600 bg-gray-800 text-white"
        />
        {editId ? (
          <button
            onClick={() => handleUpdate(editId)}
            className="bg-yellow-500 text-white px-6 py-2 rounded-md hover:bg-yellow-600"
          >
            UPDATE
          </button>
        ) : (
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600"
          >
            ADD
          </button>
        )}
      </div>

      {/* Posts List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-gray-800 text-white rounded-xl shadow-lg p-5"
          >
            <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
            <p className="text-sm text-gray-300 mb-4">{post.body}</p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setEditId(post.id);
                  setTitle(post.title);
                  setBody(post.body);
                }}
                className="bg-emerald-500 text-white px-4 py-1 rounded-md hover:bg-emerald-600"
              >
                EDIT
              </button>
              <button
                onClick={() => handleDelete(post.id)}
                className="bg-red-500 text-white px-4 py-1 rounded-md hover:bg-red-600"
              >
                DELETE
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
