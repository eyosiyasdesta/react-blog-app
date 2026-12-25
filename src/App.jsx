import { useState, useEffect, useCallback } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import NewPost from "./pages/NewPost";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://dummyjson.com/posts?limit=20");
      if (!res.ok) throw new Error("Failed to load posts");
      const data = await res.json();
      setPosts((prev) => [...prev.filter((p) => !p.userId), ...data.posts]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const addPost = (post) => setPosts((prev) => [post, ...prev]);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);
  return (
    <>
      <Navbar />
      <main className="page">
        <div key={location.pathname} className="page-transition">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  posts={posts}
                  loading={loading}
                  error={error}
                  onRetry={loadPosts}
                />
              }
            />
            <Route
              path="/posts/:id"
              element={
                <PostDetail posts={posts} loading={loading} error={error} />
              }
            />
            <Route path="/new" element={<NewPost onAdd={addPost} />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <footer className="footer">
        <span>DevBlog / CSEC Dev Bootcamp</span>
        <span>Notes from the CSEC learning curve.</span>
      </footer>
    </>
  );
}

export default App;
