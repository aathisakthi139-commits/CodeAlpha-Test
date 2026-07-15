const express = require("express");
const router = express.Router();

const Post = require("../models/Post");
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("user", "name")
            .sort({ createdAt: -1 });

        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.post("/", async (req, res) => {
    try {
        const post = new Post({
            user: req.body.user,
            username: req.body.username,
            content: req.body.content,
            image: req.body.image
        });

        await post.save();

        res.status(201).json({
            message: "Post Created Successfully",
            post
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.put("/:id/like", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post Not Found"
            });
        }

        post.likes.push(req.body.userId);

        await post.save();

        res.json({
            message: "Post Liked",
            likes: post.likes.length
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.delete("/:id", async (req, res) => {
    try {
        await Post.findByIdAndDelete(req.params.id);

        res.json({
            message: "Post Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;