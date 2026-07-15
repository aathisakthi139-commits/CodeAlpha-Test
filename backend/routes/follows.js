const express = require("express");
const router = express.Router();

const Follow = require("../models/Follow");

// Follow a User
router.post("/", async (req, res) => {
    try {
        const { follower, following } = req.body;

        // Check if already following
        const exists = await Follow.findOne({
            follower,
            following
        });

        if (exists) {
            return res.status(400).json({
                message: "Already following this user"
            });
        }

        const follow = new Follow({
            follower,
            following
        });

        await follow.save();

        res.status(201).json({
            message: "Followed Successfully",
            follow
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get Following List
router.get("/:userId", async (req, res) => {
    try {
        const following = await Follow.find({
            follower: req.params.userId
        }).populate("following", "name email");

        res.json(following);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Unfollow User
router.delete("/", async (req, res) => {
    try {
        const { follower, following } = req.body;

        await Follow.findOneAndDelete({
            follower,
            following
        });

        res.json({
            message: "Unfollowed Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;