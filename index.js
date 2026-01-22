const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;


app.use(express.json());
app.use(cors());


require("./connection"); 

const BlogModel = require("./model");


app.post("/add", async (req, res) => {
  try {
    const blog = new BlogModel(req.body);
    await blog.save();
    res.send({ message: "Blog added successfully", data: blog });
  } catch (error) {
    console.error("Error adding blog:", error);
    res.status(500).send({ message: "Error adding blog", error });
  }
});


app.get("/view", async (req, res) => {
  try {
    const blogs = await BlogModel.find();
    res.send(blogs);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).send({ message: "Error fetching blogs", error });
  }
});


app.delete("/delete/:id", async (req, res) => {
  try {
    const blog = await BlogModel.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).send({ message: "Blog not found" });
    }
    res.send({ message: "Blog deleted successfully" });
  } catch (error) {
    console.error("Error deleting blog:", error);
    res.status(500).send({ message: "Error deleting blog", error });
  }
});


app.put("/update/:id", async (req, res) => {
  try {
    const updatedBlog = await BlogModel.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        content: req.body.content,
        img_url: req.body.img_url,
      },
      { new: true } 
    );

    if (!updatedBlog) {
      return res.status(404).send({ message: "Blog not found" });
    }

    res.send({ message: "Blog updated successfully", data: updatedBlog });
  } catch (error) {
    console.error("Error updating blog:", error);
    res.status(500).send({ message: "Error updating blog", error });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
