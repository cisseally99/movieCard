import MovieCard from "../components/MovieCard";
import { movies } from "../data/movies";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <h1>Movie Catalog</h1>
        <p>Explore our collection of amazing movies</p>
      </header>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
