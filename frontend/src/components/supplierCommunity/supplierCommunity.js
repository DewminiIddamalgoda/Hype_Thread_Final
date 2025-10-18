import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SupplierCommunity() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ author: "", title: "", content: "" });
  const [commentForm, setCommentForm] = useState({});
  const navigate = useNavigate();
  const API_URL = "http://localhost:5000/api/community";

  // Fetch posts
  const fetchPosts = async () => {
    try {
      const res = await fetch(`${API_URL}/posts`);
      const data = await res.json();
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ author: "", title: "", content: "" });
    fetchPosts();
  };

  const handleLike = async (id) => {
    await fetch(`${API_URL}/posts/${id}/like`, { method: "POST" });
    fetchPosts();
  };

  const handleDislike = async (id) => {
    await fetch(`${API_URL}/posts/${id}/dislike`, { method: "POST" });
    fetchPosts();
  };

  const handleCommentChange = (id, e) => {
    setCommentForm({
      ...commentForm,
      [id]: { ...commentForm[id], [e.target.name]: e.target.value },
    });
  };

  const handleCommentSubmit = async (id, e) => {
    e.preventDefault();
    const comment = commentForm[id];
    if (!comment || !comment.author || !comment.content) return;

    await fetch(`${API_URL}/posts/${id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(comment),
    });

    setCommentForm({ ...commentForm, [id]: { author: "", content: "" } });
    fetchPosts();
  };

  return (
    <div
      className="supplier-community"
      style={{
        padding: 24,
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Top Header with Back Button */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 700,
            background: "linear-gradient(90deg,#3b82f6,#9333ea)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          📢 Supplier Community
        </h1>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "transparent",
            color: "#f87171",
            border: "1px solid #f87171",
            padding: "8px 14px",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          ⬅ Back
        </button>
      </div>

      <p style={{ opacity: 0.8, marginBottom: 20 }}>
        Share updates, like/dislike posts, and collaborate with other suppliers.
      </p>

      {/* Create New Post */}
      <form
        className="create-post"
        onSubmit={handleSubmit}
        style={{
          background: "#1e293b",
          padding: 20,
          borderRadius: 16,
          marginBottom: 30,
          boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
        }}
      >
        <input
          type="text"
          name="author"
          placeholder="Your Name"
          value={form.author}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          type="text"
          name="title"
          placeholder="Post Title"
          value={form.title}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <textarea
          name="content"
          placeholder="Write your post..."
          value={form.content}
          onChange={handleChange}
          required
          style={{ ...inputStyle, height: 100 }}
        />
        <button type="submit" style={postBtn}>
          ➕ Post
        </button>
      </form>

      {/* Grid Feed */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 20,
        }}
      >
        {posts.map((post) => (
          <div
            key={post._id}
            style={card}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-6px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <h3 style={{ fontSize: "1.3rem", marginBottom: 6 }}>{post.title}</h3>
            <p style={{ opacity: 0.9, marginBottom: 10 }}>{post.content}</p>
            <small style={{ opacity: 0.7, display: "block", marginBottom: 10 }}>
              Posted by {post.author} • {new Date(post.createdAt).toLocaleString()}
            </small>

            {/* Like + Dislike */}
            <div style={{ marginBottom: 12, display: "flex", gap: 10 }}>
              <button onClick={() => handleLike(post._id)} style={likeBtn}>
                👍 Like ({post.likes})
              </button>
              <button onClick={() => handleDislike(post._id)} style={dislikeBtn}>
                👎 Dislike ({post.dislikes || 0})
              </button>
            </div>

            {/* Comments */}
            <h4 style={{ marginBottom: 8 }}>💬 Comments</h4>
            {post.comments.length === 0 && <p>No comments yet.</p>}
            {post.comments.map((c, i) => (
              <div key={i} style={commentBox}>
                <strong>{c.author}</strong>: {c.content}
                <br />
                <small style={{ opacity: 0.7 }}>
                  {new Date(c.createdAt).toLocaleString()}
                </small>
              </div>
            ))}

            {/* Add Comment Form */}
            <form
              className="comment-form"
              onSubmit={(e) => handleCommentSubmit(post._id, e)}
              style={{ marginTop: 10 }}
            >
              <input
                type="text"
                name="author"
                placeholder="Your Name"
                value={commentForm[post._id]?.author || ""}
                onChange={(e) => handleCommentChange(post._id, e)}
                required
                style={inputStyle}
              />
              <textarea
                name="content"
                placeholder="Write a comment..."
                value={commentForm[post._id]?.content || ""}
                onChange={(e) => handleCommentChange(post._id, e)}
                required
                style={{ ...inputStyle, height: 60 }}
              />
              <button type="submit" style={commentBtn}>
                💬 Comment
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 🎨 Reusable Styles */
const inputStyle = {
  width: "100%",
  marginBottom: 10,
  padding: 10,
  borderRadius: 8,
  border: "1px solid #374151",
  background: "#0f172a",
  color: "white",
};

const postBtn = {
  background: "linear-gradient(90deg,#3b82f6,#2563eb)",
  color: "white",
  border: "none",
  padding: "10px 18px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: "bold",
};

const likeBtn = {
  background: "#10b981",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: 6,
  cursor: "pointer",
};

const dislikeBtn = {
  background: "#f97316",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: 6,
  cursor: "pointer",
};

const commentBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: 6,
  cursor: "pointer",
};

const card = {
  background: "#111827",
  padding: 20,
  borderRadius: 16,
  boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
  transition: "all 0.3s ease",
};

const commentBox = {
  background: "#0b1120",
  padding: 10,
  borderRadius: 10,
  marginBottom: 8,
  border: "1px solid #1e293b",
  boxShadow: "0 0 8px rgba(59,130,246,0.15)", // soft blue glow
};
