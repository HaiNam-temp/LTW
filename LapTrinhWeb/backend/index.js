const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const bodyParser = require("body-parser");
const jsonParser = bodyParser.json();
const jwt = require("jsonwebtoken");
const postData = require("./Blogpost.js");
const Post = require("./db/postModel.js");
const dbConnect = require("./db/dbConnect");
const User = require("./db/userModel.js");
const secretKey = process.env.JWT_SECRET || "dev_secret_change_me";

if (!process.env.JWT_SECRET) {
  console.warn("JWT_SECRET is not set. Using development fallback secret.");
}

function verifyToken(req, res, next) {
  console.log("Verifying token for request to:", req.path);
  const token = req.headers['authorization'];
  console.log("Received token:", token);
  if (typeof token !== 'undefined') {
    jwt.verify(token.split(' ')[1], secretKey, (err, decoded) => {
    if (err) {
      console.log("Token verification failed:", err);
      res.status(403).send('Invalid token');
    } else {
      console.log("Token verified successfully:", decoded);
      req.user = decoded.user;
      next();
    }
  });
  } else {res.status(401).send('Unauthorized');}
}

dbConnect();
app.use(express.json());
const port = 8000;
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/posts", verifyToken, async (req, res) => {
  try {
    const posts = await Post.find({});
    res.json(posts);
  } catch (error) {
    res.status(500).send({ error });
  }
});

app.get("/posts/:slug",verifyToken,async (req, res) => {
  const currentUser = req.user;
  console.log("User in /posts/:slug:", {
    id: currentUser?._id,
    username: currentUser?.username,
  });

  const slugfind = req.params.slug;
  const post = await Post.findOne({ slug: slugfind });
  if (post) {
    res.send(JSON.stringify(post));
  } else {
    res.status(400).send("không tồn tại");
  }
});

app.post("/api/login",jsonParser, async (req,res)=>{
  console.log("Login attempt received");
  const {username,password} =req.body;
  const user = await User.findOne({ username });
  if(!user){
    console.log("Login attempt with non-existent username:", username);
    return res.status(404).send({message:"User not found"});
  }
  if(user.password !== password){
    console.log("Incorrect password attempt for user:", username);
    return res.status(401).send({message:"Incorrect password"});
  }
 jwt.sign({ user }, secretKey, { expiresIn: "1h" }, (err, token) => {
      if (err) {
      console.log("Error generating token:", err);
      res.status(500).send("Error generating token");
      } else {
      console.log("Token generated successfully");
      res.json({ token });
      }
      });
});

app.post("/api/post", jsonParser, async (req, res) => {
  const post = new Post(req.body);
  try {
    await post.save();
    res.status(200).send("gửi bài thành công");
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});

app.post("/api/comments/:slug", verifyToken, jsonParser, async (req, res) => {
  console.log("Received comment data:", req.body);
  const {cmt} = req.body;
  const post = await Post.findOne({ slug: req.params.slug });
  if (!post) {
    return res.status(404).send({ message: "Post not found" });
  }
  post.comment.push(cmt);
  try {
    await post.save();
  } catch (error) {
    console.error("Error saving comment:", error);
    res.status(500).send({ message: "Error saving comment" });
  }
  res.status(200).send({ message: "Comment added successfully" });
});

app.get("/api/users", async (req, res) => {
  console.log("Fetching users...");
  const Users = await User.find({});
  res.send(Users);
});

app.listen(8000, "0.0.0.0", () => {
  console.log("Server running");
});
