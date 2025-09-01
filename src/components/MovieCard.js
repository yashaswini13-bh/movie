// src/components/MovieCard.js
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4">
      <img src={movie.image} alt={movie.title} className="rounded-lg w-full h-60 object-cover" />
      <h2 className="text-xl font-semibold mt-2">{movie.title}</h2>
      <p>⭐ {movie.rating} | {movie.genre}</p>
      <Link to={`/movies/${movie.id}`} className="text-blue-600 underline">View Details</Link>
    </div>
  );
}
