const express = require("express");
const cors = require("cors");
const app = express();
const bodyParser = require("body-parser");
const jsonParser = bodyParser.json();
const postData = require("./Blogpost.js");
const Post = require("./db/postModel.js");
const dbConnect = require("./db/dbConnect");
dbConnect();
app.use(express.json());
const port = 8000;
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find({});
    res.json(posts);
  } catch (error) {
    res.status(500).send({ error });
  }
});

app.get("/posts/:slug", async (req, res) => {
  const slugfind = req.params.slug;
  const post = await Post.findOne({ slug: slugfind });
  if (post) {
    res.send(JSON.stringify(post));
  } else {
    res.status(400).send("không tồn tại");
  }
});

app.post("/api/login", jsonParser, (req, res) => {
  const creds = {
    username: req.body.username,
    password: req.body.password,
  };

  if (creds.username === "admin" && creds.password === "12345") {
    res.status(200).send({ message: "đăng nhập thành công " });
  } else {
    res.status(400).send({ message: "đăng nhập thất bại" });
  }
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

app.post("/api/comments", jsonParser, async (req, res) => {
  console.log("Received comment data:", req.body);
  const {cmt} = req.body;
  postData.Blogpost.push(cmt);
  res.status(200).send({message : "thêm thành công"})
})


app.listen(8000, "0.0.0.0", () => {
  console.log("Server running");
});
