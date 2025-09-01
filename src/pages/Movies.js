// src/pages/Movies.js
import { movies } from "../data.js";
import MovieCard from "../components/MovieCard";

export default function Movies() {
  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
    </div>
  );
}
