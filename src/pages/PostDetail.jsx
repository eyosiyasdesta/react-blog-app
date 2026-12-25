import { useParams, Link } from "react-router-dom";
import { authorOf, tagOf, initials, readTime, pretty } from "../utils";

function PostDetail({ posts, loading, error }) {
  const { id } = useParams();

  if (loading) return <p className="state">⏳ Loading post...</p>;
  if (error) return <p className="state">❌ {error}</p>;

  const post = posts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <div className="state">
        <p>😕 Post not found.</p>
        <Link className="btn" to="/">
          ← Back to posts
        </Link>
      </div>
    );
  }

  const author = authorOf(post);

  return (
    <article className="reading">
      <Link to="/" className="back">
        ← Back to posts
      </Link>
      <p className="eyebrow">{tagOf(post)} / FEATURED</p>
      <h1>{pretty(post.title)}</h1>
      <div className="byline">
        <span className="avatar">{initials(author)}</span>
        <div>
          {author}
          <small>{readTime(post)}</small>
        </div>
      </div>
      {post.body.split("\n").map((para, i) => (
        <p key={i}>{para}</p>
      ))}
      <blockquote className="pull">
        Confusion is not a detour. It’s part of the work.
      </blockquote>
      <Link className="more" to="/">
        Explore more posts →
      </Link>
    </article>
  );
}

export default PostDetail;
