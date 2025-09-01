// src/components/Navbar.js
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 p-4 text-white flex justify-between">
      <h1 className="text-xl font-bold">🎬 MovieReview</h1>
      <div>
        <Link to="/" className="px-4">Home</Link>
        <Link to="/movies" className="px-4">Movies</Link>
      </div>
    </nav>
  );
}
