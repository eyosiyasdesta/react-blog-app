import { Link } from "react-router-dom";
import { authorOf, tagOf, initials, readTime, pretty } from "../utils";

function PostCard({ post, index }) {
  const author = authorOf(post);
  return (
    <article className="card" style={{ "--i": index }}>
      <div className="card-top">
        <span className="tag">{tagOf(post)}</span>
        <span className="num">{String(index + 2).padStart(2, "0")}</span>
      </div>
      <h2>
        <Link to={`/posts/${post.id}`}>{pretty(post.title)}</Link>
      </h2>
      <p className="excerpt">{post.body.slice(0, 90)}…</p>
      <div className="card-foot">
        <span className="meta">
          <span className="avatar">{initials(author)}</span>
          {readTime(post)}
        </span>
        <Link className="more" to={`/posts/${post.id}`}>
          Read more →
        </Link>
      </div>
    </article>
  );
}

export default PostCard;
