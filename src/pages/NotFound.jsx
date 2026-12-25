import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="status">
      <h1>404</h1>
      <p> This page doesn't exist.</p>
      <Link to="/" className="back-link">
        ← Back home
      </Link>
    </div>
  );
}

export default NotFound;
