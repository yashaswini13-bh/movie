// src/pages/MovieDetails.js
import { useParams } from "react-router-dom";
import { movies } from "../data.js";
import ReviewList from "../components/ReviewList";
import ReviewForm from "../components/ReviewForm";
import { useState } from "react";

export default function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find(m => m.id === Number(id));
  const [reviews, setReviews] = useState(movie.reviews);

  const addReview = (review) => {
    setReviews([...reviews, review]);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{movie.title}</h1>
      <p className="my-2">{movie.description}</p>
      <img src={movie.image} alt={movie.title} className="w-80 my-4 rounded-lg" />
      <ReviewList reviews={reviews} />
      <ReviewForm addReview={addReview} />
    </div>
  );
}
