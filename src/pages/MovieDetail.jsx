import { useParams, Link } from "react-router-dom";
import { movies } from "../data/movies";
import "./MovieDetail.css";

function MovieDetail() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-detail">
        <div className="movie-not-found">
          <h1>Movie not found</h1>
          <Link to="/" className="back-button">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-detail">
      <Link to="/" className="back-button">
        ← Back to Home
      </Link>

      <div className="detail-container">
        <div className="detail-header">
          <img src={movie.image} alt={movie.title} className="detail-poster" />
          <div className="detail-text">
            <h1>{movie.title}</h1>
            <p className="description">{movie.description}</p>
          </div>
        </div>

        <div className="trailer-section">
          <h2>Trailer</h2>
          <div className="trailer-container">
            <iframe
              width="100%"
              height="600"
              src={movie.trailer}
              title={`${movie.title} Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
