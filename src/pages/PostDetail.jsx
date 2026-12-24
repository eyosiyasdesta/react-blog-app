import { useParams, Link } from "react-router-dom";

function PostDetail({ posts, loading, error }) {
  const { id } = useParams();

  if (loading) return <p className="status">⏳ Loading post...</p>;
  if (error) return <p className="status error">❌ {error}</p>;

  const post = posts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <div className="status">
        <p>Post not found.</p>
        <Link to="/">← Back to posts</Link>
      </div>
    );
  }

  return (
    <article className="post-detail">
      <Link to="/">← Back to posts</Link>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}

export default PostDetail;
