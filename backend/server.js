const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/socialmedia", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// User Schema
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    bio: String
});

const User = mongoose.model("User", userSchema);

// Post Schema
const postSchema = new mongoose.Schema({
    username: String,
    content: String,
    likes: {
        type: Number,
        default: 0
    },
    comments: [
        {
            text: String,
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ]
});

const Post = mongoose.model("Post", postSchema);

// Create User
app.post("/users", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.json(user);
});

// Get Users
app.get("/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// Create Post
app.post("/posts", async (req, res) => {
    const post = new Post(req.body);
    await post.save();
    res.json(post);
});

// Get Posts
app.get("/posts", async (req, res) => {
    const posts = await Post.find();
    res.json(posts);
});

// Like Post
app.put("/posts/:id/like", async (req, res) => {
    const post = await Post.findById(req.params.id);
    post.likes++;
    await post.save();
    res.json(post);
});

// Add Comment
app.put("/posts/:id/comment", async (req, res) => {
    const post = await Post.findById(req.params.id);

    post.comments.push({
        text: req.body.text
    });

    await post.save();

    res.json(post);
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});