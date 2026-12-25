import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="state">
      <p className="eyebrow">ERROR / 404</p>
      <h1 className="big">404</h1>
      <p>Page not found. This page doesn't exist.</p>
      <Link className="btn" to="/">
        ← Back home
      </Link>
    </div>
  );
}

export default NotFound;
