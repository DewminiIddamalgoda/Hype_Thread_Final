import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE =
  import.meta?.env?.VITE_API_BASE_URL ||
  process.env.REACT_APP_API_URL ||
  "http://localhost:5000";

export default function SupplierSCommunity() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ author: "", title: "", content: "" });
  const [commentForm, setCommentForm] = useState({});
  const [supplierId, setSupplierId] = useState("");
  const [supplierName, setSupplierName] = useState("");
  const navigate = useNavigate();

  const COMMUNITY_API = `${API_BASE}/api/community`;

  /* ---------- Token helpers ---------- */
  function getToken() {
    return (
      localStorage.getItem("supplierToken") ||
      sessionStorage.getItem("supplierToken")
    );
  }

  function signOut() {
    localStorage.removeItem("supplierToken");
    sessionStorage.removeItem("supplierToken");
    localStorage.removeItem("supplierId");
    sessionStorage.removeItem("supplierId");
    localStorage.removeItem("supplierName");
    localStorage.removeItem("authRole");
    window.location.href = "/";
  }

  /* ---------- Fetch current supplier (name/id) ---------- */
  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) {
        navigate("/supplierlogin");
        return;
      }
      try {
        const res = await fetch(`${API_BASE}/Suppliers/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!data?.success || !data?.supplier) {
          throw new Error(data?.message || "Failed to load supplier");
        }
        const s = data.supplier;
        setSupplierId(s._id || "");
        setSupplierName(s.name || "");
        // prefill the author field with the logged-in supplier name
        setForm((f) => ({ ...f, author: s.name || "" }));
      } catch (e) {
        console.error(e);
        // if token invalid/expired, send them to login
        navigate("/supplierlogin");
      }
    })();
  }, [navigate]);

  /* ---------- Fetch posts ---------- */
  const fetchPosts = async () => {
    try {
      const res = await fetch(`${COMMUNITY_API}/posts`);
      const data = await res.json();
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  /* ---------- Create Post ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Force author to the logged-in supplier (safety)
    const payload = {
      author: supplierName || form.author,
      title: form.title,
      content: form.content,
    };

    if (!payload.author) {
      alert("Could not determine the logged-in supplier name.");
      return;
    }

    await fetch(`${COMMUNITY_API}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setForm({ author: supplierName || "", title: "", content: "" });
    fetchPosts();
  };

  /* ---------- Likes & Dislikes ---------- */
  const handleLike = async (id) => {
    await fetch(`${COMMUNITY_API}/posts/${id}/like`, { method: "POST" });
    fetchPosts();
  };

  const handleDislike = async (id) => {
    await fetch(`${COMMUNITY_API}/posts/${id}/dislike`, { method: "POST" });
    fetchPosts();
  };

  /* ---------- Comments ---------- */
  const handleCommentChange = (id, e) => {
    setCommentForm((prev) => ({
      ...prev,
      [id]: { ...prev[id], [e.target.name]: e.target.value },
    }));
  };

  const handleCommentSubmit = async (id, e) => {
    e.preventDefault();
    const comment = commentForm[id];
    if (!comment || !comment.author || !comment.content) return;

    await fetch(`${COMMUNITY_API}/posts/${id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(comment),
    });

    setCommentForm((prev) => ({ ...prev, [id]: { author: "", content: "" } }));
    fetchPosts();
  };

  /* ---------- Header (nav bar) ---------- */
  const Header = () => (
    <header style={header}>
      <h1 style={headerTitle}>Supplier Dashboard</h1>
      <nav style={nav}>
        <a href="/supplier/profile" className="nav-link">👤 Profile</a>
        <a href={supplierId ? `/supplierS/${supplierId}/orders` : "#"} className="nav-link">📦 Orders</a>
        <a href={supplierId ? `/supplierS/${supplierId}/history` : "#"} className="nav-link">📜 History</a>
        <a href="/supplier/community" className="nav-link active">👥 Community</a>
        <button onClick={signOut} style={signOutBtn}>🚪 Sign Out</button>
      </nav>
    </header>
  );

  return (
    <div
      className="supplier-scommunity"
      style={{
        padding: 24,
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <Header />

      {/* Title + Back */}
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto 20px auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "1.75rem",
            fontWeight: 700,
            background: "linear-gradient(90deg,#3b82f6,#9333ea)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          📢 Supplier Community
        </h2>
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

      <p style={{ opacity: 0.8, margin: "0 auto 20px", maxWidth: 960 }}>
        Share updates, like/dislike posts, and collaborate with other suppliers.
      </p>

      {/* Create New Post (author is read-only) */}
      <form
        className="create-post"
        onSubmit={handleSubmit}
        style={{ ...formCard, maxWidth: 960, margin: "0 auto 30px" }}
      >
        <div style={{ marginBottom: 10 }}>
          <label style={{ fontSize: 13, color: "#cbd5e1" }}>Author</label>
          <input
            type="text"
            name="author"
            value={supplierName || form.author || ""}
            readOnly
            style={{
              ...inputStyle,
              background: "#1e293b",
              color: "#94a3b8",
              cursor: "not-allowed",
            }}
          />
        </div>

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
          maxWidth: 960,
          margin: "0 auto",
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
            <h3 style={{ fontSize: "1.25rem", marginBottom: 6 }}>
              {post.title}
            </h3>
            <p style={{ opacity: 0.9, marginBottom: 10 }}>{post.content}</p>
            <small style={{ opacity: 0.7, display: "block", marginBottom: 10 }}>
              Posted by {post.author} •{" "}
              {new Date(post.createdAt).toLocaleString()}
            </small>

            {/* Like + Dislike */}
            <div style={{ marginBottom: 12, display: "flex", gap: 10 }}>
              <button
                onClick={() => handleLike(post._id)}
                style={likeBtn}
              >
                👍 Like ({post.likes})
              </button>
              <button
                onClick={() => handleDislike(post._id)}
                style={dislikeBtn}
              >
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

            {/* Add Comment */}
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

      {/* Hover styles for nav */}
      <style>{`
        .nav-link {
          position: relative;
          color: #e2e8f0;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          padding: 6px 10px;
          border-radius: 6px;
          transition: all 0.25s ease;
        }
        .nav-link:hover { color: #60a5fa; }
        .nav-link.active {
          background: rgba(59,130,246,0.15);
          border: 1px solid rgba(59,130,246,0.35);
        }
      `}</style>
    </div>
  );
}

/* ====== Styles ====== */
const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 24,
  padding: "14px 20px",
  borderRadius: 12,
  background: "rgba(15,23,42,0.9)",
  border: "1px solid rgba(148,163,184,0.25)",
};
const headerTitle = {
  margin: 0,
  fontSize: 20,
  fontWeight: 700,
  color: "#f8fafc",
};
const nav = { display: "flex", gap: 16, alignItems: "center" };
const signOutBtn = {
  padding: "6px 12px",
  borderRadius: 6,
  border: "none",
  background: "linear-gradient(135deg,#ef4444,#b91c1c)",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
};

const formCard = {
  background: "#1e293b",
  padding: 20,
  borderRadius: 16,
  boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
};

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
  background: "#1f2937",
  padding: 8,
  borderRadius: 8,
  marginBottom: 6,
};
