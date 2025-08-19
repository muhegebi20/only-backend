const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/blog.model");
const app = express();

app.use(express.json());

main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/p_blogs");
}

/**
 *post /blogs create blogs =
 *get  /blogs  get all blogs =
 *get  /blogs/:id get a blog =
 *patch /blogs/:id update a blog
 *delete /blogs/:id  delete blog
 */

app.get("/blogs", async (req, res) => {
  const blogs = await Blog.find({});
  return res.status(200).json({ blogs: blogs });
});
app.get("/blogs/:blogId", async (req, res) => {
  const { blogId } = req.params;
  let blog = await Blog.findById(blogId);
  return res.status(200).json(blog);
});
app.patch("/blogs/:blogId", async (req, res) => {
  const { blogId } = req.params;
  const updatedblog = await Blog.findByIdAndUpdate(blogId, req.body);
  return res.status(200).json(updatedblog);
});
app.post("/blogs", async (req, res) => {
  const newblog = new Blog(req.body);
  console.log(newblog);
  let blog = await newblog.save();
  return res.status(200).json({ blog: blog });
});
app.delete("/blogs/:blogId", async (req, res) => {
  const { blogId } = req.params;
  await Blog.findByIdAndDelete(blogId);
  return res.status(200).json({ message: "successfully deleted" });
});

app.listen(3000, () => {
  console.log("listening on port 3000\nhttp://localhost:3000");
});
