// src/components/ReviewForm.js
import { useState } from "react";

export default function ReviewForm({ addReview }) {
  const [user, setUser] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    addReview({ user, comment, rating: Number(rating) });
    setUser(""); setComment(""); setRating(5);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded mt-4">
      <input value={user} onChange={(e) => setUser(e.target.value)} placeholder="Your Name" required className="block w-full p-2 mb-2 border" />
      <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Your Review" required className="block w-full p-2 mb-2 border" />
      <select value={rating} onChange={(e) => setRating(e.target.value)} className="p-2 border mb-2">
        {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
      </select>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
    </form>
  );
}
