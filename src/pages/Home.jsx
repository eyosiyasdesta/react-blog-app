import { Link } from "react-router-dom";

function Home({ posts, loading, error }) {
  if (loading) return <p className="status">⏳ Loading posts...</p>;
  if (error) return <p className="status error">❌ {error}</p>;
  if (posts.length === 0) return <p className="status">📭 No posts yet.</p>;

  return (
    <>
      <h1>Latest Posts</h1>
      <div className="post-grid">
        {posts.map((post) => (
          <article className="post-card" key={post.id}>
            <h2>{post.title}</h2>
            {post.author && <small className="author">by {post.author}</small>}
            <p>{post.body.slice(0, 90)}...</p>
            <Link to={`/posts/${post.id}`}>Read more →</Link>
          </article>
        ))}
      </div>
    </>
  );
}

export default Home;
