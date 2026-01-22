import { Box, Button, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [inputs, setInputs] = useState({
    title: "",
    content: "",
    img_url: "",
    _id: "", 
  });

  
  useEffect(() => {
    if (location.state?.blog) {
      
      setInputs({
        title: location.state.blog.title || "",
        content: location.state.blog.content || "",
        img_url: location.state.blog.img_url || "",
        _id: location.state.blog._id,
      });
    }
  }, [location.state]);

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      if (inputs._id) {
        
        const res = await axios.put(
          `http://localhost:3001/update/${inputs._id}`,
          {
            title: inputs.title,
            content: inputs.content,
            img_url: inputs.img_url,
          }
        );
        alert(res.data.message);
      } else {
        
        const res = await axios.post("http://localhost:3001/add", {
          title: inputs.title,
          content: inputs.content,
          img_url: inputs.img_url,
        });
        alert(res.data.message);
      }
      navigate("/"); 
    } catch (err) {
      console.log(err);
      alert("Something went wrong!");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "90vh",
      }}
    >
      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          width: "600px",
        }}
        onSubmit={(e) => e.preventDefault()} 
      >
        <TextField
          variant="outlined"
          placeholder="Title"
          onChange={inputHandler}
          name="title"
          value={inputs.title}
          fullWidth
        />
        <TextField
          variant="outlined"
          placeholder="Content"
          onChange={inputHandler}
          name="content"
          value={inputs.content}
          multiline
          rows={4}
        />
        <TextField
          variant="outlined"
          placeholder="Image URL"
          onChange={inputHandler}
          name="img_url"
          value={inputs.img_url}
        />

        <Button
          variant="contained"
          color="secondary"
          onClick={handleSubmit}
        >
          {inputs._id ? "Update Blog" : "Add Blog"}
        </Button>
      </Box>
    </Box>
  );
};

export default Add;
