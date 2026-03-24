import { useState } from "react";
import "./App.css";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(1);

  function addMovie() {
    if (name.trim() === "") return;

    const newMovie = {
      id: Date.now(),
      name,
      review,
      rating,
    };

    setMovies([...movies, newMovie]);

    setName("");
    setReview("");
    setRating(1);
  }

  function removeMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  return (
    <div className="container">
      <h1>🎬 Movies Watch List</h1>

      <div className="form">
        <input
          placeholder="Movie name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Review"
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />

        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          <option value={1}>⭐</option>
          <option value={2}>⭐⭐</option>
          <option value={3}>⭐⭐⭐</option>
          <option value={4}>⭐⭐⭐⭐</option>
          <option value={5}>⭐⭐⭐⭐⭐</option>
        </select>

        <button onClick={addMovie}>Add Movie</button>
      </div>

      <div className="list">
        {movies.map((movie) => (
          <div className="movie" key={movie.id}>
            <h3>{movie.name}</h3>
            <p>
              <strong>Review:</strong> {movie.review}
            </p>
            <p>
              <strong>Rating:</strong> {"⭐".repeat(movie.rating)}
            </p>

            <button onClick={() => removeMovie(movie.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
