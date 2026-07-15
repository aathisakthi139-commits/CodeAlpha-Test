const express = require("express");
const router = express.Router();

const User = require("../models/User");

// Create User (Register)
router.post("/register", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();

        res.status(201).json({
            message: "User Registered Successfully",
            user
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({
            email,
            password
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        res.json({
            message: "Login Successful",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Users
router.get("/", async (req, res) => {
    try {
        const users = await User.find();

        res.json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get User by ID
router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        res.json(user);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;