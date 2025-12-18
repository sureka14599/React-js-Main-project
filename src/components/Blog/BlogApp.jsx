import React, { useEffect } from "react";
import BlogForm from "./BlogForm.jsx";
import BlogList from "./BlogList.jsx";
import useLocalStorage from "../../hooks/useLocalStorage.jsx";
import "./blog.css";

function BlogApp() {
  const [posts, setPosts] = useLocalStorage("blog-posts", []);

  useEffect(() => {
    document.title = posts.length ? `${posts[0].title} - My Blog` : "My Blog";
  }, [posts]);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="blog-container">
      <header className="blog-header">
        <h1>Personal Blog</h1>
        <p>Share your thoughts with the world</p>
      </header>

      <BlogForm onAddPost={addPost} />
      <BlogList posts={posts} setPosts={setPosts} />
    </div>
  );
}

export default BlogApp;
