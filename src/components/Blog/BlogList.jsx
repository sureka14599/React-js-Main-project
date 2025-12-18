import React from "react";

function BlogList({ posts, setPosts }) {
  const deletePost = (id) => {
    if (window.confirm("Delete this post?")) {
      setPosts(posts.filter((post) => post.id !== id));
    }
  };

  if (!posts.length) {
    return <p className="empty-text">No posts yet. Create one!</p>;
  }

  return (
    <div className="blog-list">
      {posts.map((post) => (
        <article key={post.id} className="blog-item">
          <h3>{post.title}</h3>
          <small>{post.date}</small>
          <p>{post.content}</p>

          <button className="btn-delete" onClick={() => deletePost(post.id)}>
            Delete
          </button>
        </article>
      ))}
    </div>
  );
}

export default BlogList;
