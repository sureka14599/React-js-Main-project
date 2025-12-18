import React, { useState } from "react";

function BlogForm({ onAddPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content) return;

    onAddPost({
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleDateString(),
    });

    setTitle("");
    setContent("");
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Blog Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Content</label>
        <textarea
          rows="5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>

      <button className="btn-primary" type="submit">
        Publish Post
      </button>
    </form>
  );
}

export default BlogForm;
