import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { authorOf, tagOf, initials, readTime, pretty } from "../utils";

function Skeletons() {
  return (
    <div className="grid">
      {[...Array(6)].map((_, i) => (
        <div className="card skeleton" key={i}>
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}

function Home({ posts, loading, error, onRetry }) {
  const [featured, ...rest] = posts;

  return (
    <>
      <header className="hero">
        <p className="eyebrow">CSEC DEV BOOTCAMP · COHORT 2026</p>
        <div className="hero-row">
          <h1>The learning curve.</h1>
          <p className="tagline">
            Field notes from the CSEC Dev Bootcamp, written by the people
            learning it.{" "}
          </p>
        </div>
      </header>

      {loading && <Skeletons />}

      {error && (
        <div className="state">
          <p>❌ {error}</p>
          <button className="btn" onClick={onRetry}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="state">
          <p>📭 No posts yet.</p>
          <Link className="btn" to="/new">
            Write the first post
          </Link>
        </div>
      )}

      {featured && (
        <>
          <article className="featured">
            <div className="featured-text">
              <p className="eyebrow">
                ★ FEATURED · {tagOf(featured).toUpperCase()}
              </p>
              <h2>
                <Link to={`/posts/${featured.id}`}>
                  {pretty(featured.title)}
                </Link>
              </h2>
              <p>{featured.body.slice(0, 140)}…</p>
              <div className="card-foot">
                <span className="meta">
                  <span className="avatar">{initials(authorOf(featured))}</span>
                  {authorOf(featured)} · {readTime(featured)}
                </span>
                <Link className="more" to={`/posts/${featured.id}`}>
                  Read more →
                </Link>
              </div>
            </div>
            <div className="featured-art" aria-hidden="true">
              🌿
            </div>
          </article>

          <div className="section-head">
            <h2>Latest posts</h2>
            <span className="eyebrow">{posts.length} ENTRIES</span>
          </div>
          <div className="grid">
            {rest.map((p, i) => (
              <PostCard key={p.id} post={p} index={i} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Home;
