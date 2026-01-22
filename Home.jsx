import {
    Box,
    Card,
    CardActions,
    CardContent,
    CardMedia,
    Button,
    Typography,
  } from "@mui/material";
  import React, { useEffect, useState } from "react";
  import axios from "axios";
  import { useNavigate } from "react-router-dom";
  
  const Home = () => {
    const [blogs, setBlogs] = useState([]);
    const navigate = useNavigate();
  
  
    useEffect(() => {
      fetchBlogs();
    }, []);
  
    const fetchBlogs = () => {
      axios
        .get("http://localhost:3001/view")
        .then((res) => setBlogs(res.data))
        .catch((err) => console.log(err));
    };
  
   
    const deleteBlog = (id) => {
      axios
        .delete(`http://localhost:3001/delete/${id}`)
        .then((res) => {
          alert(res.data.message);
          setBlogs(blogs.filter((blog) => blog._id !== id));
        })
        .catch((err) => console.log(err));
    };
  

    const updateBlog = (blog) => {
      navigate("/add", { state: { blog } });
    };
  
    return (
      <Box
        sx={{
          display: "flex",
          gap: 3,
          padding: 3,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {blogs.map((blog) => (
          <Card key={blog._id} sx={{ width: 345 }}>
            <CardMedia
              component="img"
              height="180"
              image={blog.img_url}
              alt={blog.title}
            />
            <CardContent>
              <Typography variant="h6">{blog.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {blog.content}
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onClick={() => deleteBlog(blog._id)}
              >
                DELETE
              </Button>
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onClick={() => updateBlog(blog)}
              >
                UPDATE
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    );
  };
  
  export default Home;
  