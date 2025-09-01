// src/components/ReviewList.js
export default function ReviewList({ reviews }) {
  return (
    <div>
      <h3 className="text-lg font-semibold">Reviews</h3>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((r, i) => (
          <div key={i} className="border p-2 my-2 rounded">
            <p><strong>{r.user}</strong>: {r.comment}</p>
            <p>⭐ {r.rating}</p>
          </div>
        ))
      )}
    </div>
  );
}
