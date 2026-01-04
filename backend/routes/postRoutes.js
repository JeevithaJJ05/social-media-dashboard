const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE POST
router.post("/", auth, async (req, res) => {
  const post = new Post({
    text: req.body.text,
    user: req.user
  });
  await post.save();
  res.json(post);
});

// GET ALL POSTS
router.get("/", async (req, res) => {
  const posts = await Post.find()
    .populate("user", "username")
    .populate("comments.user", "username");
  res.json(posts);
});

// LIKE / UNLIKE POST
router.put("/like/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (post.likes.includes(req.user)) {
    post.likes = post.likes.filter(
      id => id.toString() !== req.user
    );
  } else {
    post.likes.push(req.user);
  }

  await post.save();
  res.json(post);
});

// ADD COMMENT
router.post("/comment/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);

  post.comments.push({
    user: req.user,
    text: req.body.text
  });

  await post.save();
  res.json(post);
});

module.exports = router;
