import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<h1>Home</h1>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
