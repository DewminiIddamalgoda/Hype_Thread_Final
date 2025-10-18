import CommunityPost from "../supplierModel/communityModel.js";

// ✅ Get all posts
const getAllPosts = async (req, res) => {
  try {
    const posts = await CommunityPost.find().sort({ createdAt: -1 });
    // Always return an array, even if empty
    res.json(posts);
  } catch (err) {
    res.status(500).json([]);
  }
};

// ✅ Create new post
const createPost = async (req, res) => {
  try {
    const { author, title, content } = req.body;
    if (!author || !title || !content) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const newPost = new CommunityPost({ author, title, content });
    await newPost.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ error: "Failed to create post" });
  }
};

// ✅ Delete post
const deletePost = async (req, res) => {
  try {
    await CommunityPost.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete post" });
  }
};

// ✅ Like a post
const likePost = async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    post.likes += 1;
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to like post" });
  }
};

// ✅ Add comment
const addComment = async (req, res) => {
  try {
    const { author, content } = req.body;
    if (!author || !content) {
      return res.status(400).json({ error: "Author and content are required" });
    }

    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    post.comments.push({ author, content });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to add comment" });
  }
};
// ✅ Dislike a post
const dislikePost = async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    post.dislikes += 1;
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to dislike post" });
  }
};

export {
  getAllPosts,
  createPost,
  deletePost,
  likePost,
  addComment,
  dislikePost,
};
