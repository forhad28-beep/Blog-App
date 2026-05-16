import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Button, InputLabel, TextField, Typography } from "@mui/material";

const BlogDetails = () => {
  const [blog, setBlog] = useState({});
  const id = useParams().id;
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    title: "",
    description: "",
    image: "",
  });
  // get blog details
  const getBlogDetail = async () => {
    try {
      const { data } = await axios.get(`/api/v1/blog/get-blog/${id}`);
      if (data?.success) {
        setBlog(data?.blog);
        setInputs({
          title: data?.blog.title,
          description: data?.blog.description,
          image: data?.blog.image,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBlogDetail();
  }, [id]);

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
      const { data } = await axios.put(`/api/v1/blog/update-blog/${id}`, {
        title: inputs.title,
        description: inputs.description,
        image: inputs.image,
        user: id,
      });
      if (data?.success) {
        toast.success("Blog Updated");
        navigate("/my-blogs");
      }
    } catch (error) {
      console.log(error);
    }
  };
  console.log(blog);
  return (
    <>
      <form onSubmit={handleSubmit}>
        <Box
          sx={{
            width: {
              xs: "90%",
              sm: "70%",
              md: "50%",
            },
            border: "1px solid #ddd",
            borderRadius: 4,
            padding: 4,
            margin: "40px auto",
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#fff",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              textAlign: "center",
              fontWeight: "bold",
              paddingBottom: 3,
              color: "gray",
            }}
          >
            Update A Post
          </Typography>

          <InputLabel
            sx={{
              mb: 1,
              mt: 2,
              fontSize: "20px",
              fontWeight: "bold",
            }}
          >
            Title
          </InputLabel>

          <TextField
            name="title"
            value={inputs.title}
            onChange={handleChange}
            variant="outlined"
            required
            fullWidth
          />

          <InputLabel
            sx={{
              mb: 1,
              mt: 2,
              fontSize: "20px",
              fontWeight: "bold",
            }}
          >
            Description
          </InputLabel>

          <TextField
            name="description"
            value={inputs.description}
            onChange={handleChange}
            variant="outlined"
            required
            fullWidth
            multiline
            rows={4}
          />

          <InputLabel
            sx={{
              mb: 1,
              mt: 2,
              fontSize: "20px",
              fontWeight: "bold",
            }}
          >
            Image URL
          </InputLabel>

          <TextField
            name="image"
            value={inputs.image}
            onChange={handleChange}
            variant="outlined"
            required
            fullWidth
          />

          <Button
            type="submit"
            color="warning"
            variant="contained"
            sx={{
              mt: 4,
              py: 1.5,
              borderRadius: 3,
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            UPDATE
          </Button>
        </Box>
      </form>
    </>
  );
};

export default BlogDetails;