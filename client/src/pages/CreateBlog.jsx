import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Box, Button, InputLabel, TextField, Typography } from "@mui/material";
import toast from "react-hot-toast";
const CreateBlog = () => {
  const id = localStorage.getItem("userId");
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    title: "",
    description: "",
    image: "",
  });
  // input change
  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };
  //form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/v1/blog/create-blog", {
        title: inputs.title,
        description: inputs.description,
        image: inputs.image,
        user: id,
      });
      if (data?.success) {
        toast.success("Blog Created");
        navigate("/my-blogs");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <Box
          sx={{
            maxWidth: 600,
            width: "90%",
            margin: "40px auto",
            padding: 4,
            borderRadius: 4,
            background: "#fff",
            boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              textAlign: "center",
              fontWeight: "bold",
              mb: 2,
              color: "#222",
            }}
          >
            Create A Post
          </Typography>

          <Box>
            <InputLabel
              sx={{
                mb: 1,
                fontWeight: 600,
                color: "#555",
              }}
            >
              Title
            </InputLabel>

            <TextField
              name="title"
              value={inputs.title}
              onChange={handleChange}
              placeholder="Enter post title"
              variant="outlined"
              fullWidth
              required
              sx={{
                backgroundColor: "#f9f9f9",
                borderRadius: 2,
              }}
            />
          </Box>

          <Box>
            <InputLabel
              sx={{
                mb: 1,
                fontWeight: 600,
                color: "#555",
              }}
            >
              Description
            </InputLabel>

            <TextField
              name="description"
              value={inputs.description}
              onChange={handleChange}
              placeholder="Write your post description..."
              variant="outlined"
              fullWidth
              multiline
              rows={5}
              required
              sx={{
                backgroundColor: "#f9f9f9",
                borderRadius: 2,
              }}
            />
          </Box>

          <Box>
            <InputLabel
              sx={{
                mb: 1,
                fontWeight: 600,
                color: "#555",
              }}
            >
              Image URL
            </InputLabel>

            <TextField
              name="image"
              value={inputs.image}
              onChange={handleChange}
              placeholder="Paste image URL"
              variant="outlined"
              fullWidth
              required
              sx={{
                backgroundColor: "#f9f9f9",
                borderRadius: 2,
              }}
            />
          </Box>

          <Button
            type="submit"
            variant="contained"
            sx={{
              mt: 2,
              py: 1.5,
              fontWeight: "bold",
              fontSize: "16px",
              borderRadius: 3,
              textTransform: "none",
            }}
          >
            Publish Post
          </Button>
        </Box>
      </form>
    </>
  );
};

export default CreateBlog;