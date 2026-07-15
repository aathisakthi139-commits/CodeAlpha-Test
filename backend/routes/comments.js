const express = require("express");
const router = express.Router();

const Comment = require("../models/Comment");

// Get All Comments
router.get("/", async (req, res) => {
    try {
        const comments = await Comment.find()
            .populate("user", "name")
            .populate("post");

        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add Comment
router.post("/", async (req, res) => {
    try {
        const comment = new Comment({
            post: req.body.post,
            user: req.body.user,
            username: req.body.username,
            comment: req.body.comment
        });

        await comment.save();

        res.status(201).json({
            message: "Comment Added Successfully",
            comment
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete Comment
router.delete("/:id", async (req, res) => {
    try {
        await Comment.findByIdAndDelete(req.params.id);

        res.json({
            message: "Comment Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;