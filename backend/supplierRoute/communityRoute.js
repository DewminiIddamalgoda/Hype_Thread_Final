import express from "express";
import {
  getAllPosts,
  createPost,
  deletePost,
  likePost,
  addComment,
  dislikePost,
} from "../supplierControllers/communityController.js";

const router = express.Router();

// Community post routes
router.get("/posts", getAllPosts);         // Get all posts
router.post("/posts", createPost);         // Create post
router.delete("/posts/:id", deletePost);   // Delete post
router.post("/posts/:id/like", likePost);  // Like post
router.post("/posts/:id/comments", addComment); // Add comment
router.post("/posts/:id/dislike", dislikePost);//dislike

export default router;
