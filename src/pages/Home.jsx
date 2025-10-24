import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function All() {
  const [movie, setMovie] = useState([]);
  const [search, setSearch] = useState(""); // store user input
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const keywords = ["comedy", "action", "thriller", "drama", "romance", "anime"];

  // Fetch movies for all categories
  const fetchAllMovies = async () => {
    setLoading(true);
    setError("");
    try {
      let all_movies = [];
      for (const keyword of keywords) {
        const res = await fetch(`https://www.omdbapi.com/?s=${keyword}&apikey=e3bc42be`);
        const data = await res.json();
        if (data.Response === "True") {
          all_movies = [...all_movies, ...data.Search];
        }
      }
      setMovie(all_movies);
    } catch (err) {
      setError("Error fetching movies");
    }
    setLoading(false);
  };

  // Search movies by keyword
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(search)}&apikey=e3bc42be`
      );
      const data = await res.json();
      if (data.Response === "True") {
        setMovie(data.Search);
      } else {
        setMovie([]);
        setError(data.Error);
      }
    } catch (err) {
      setError("Network error. Try again.");
    }
    setLoading(false);
    setSearch(""); // clear input
  };

  useEffect(() => {
    fetchAllMovies();
  }, []);

  return (
    <div className="p-4">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="flex justify-center mb-4 ">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search movies..."
          className="bg-white p-3 rounded-l-xl w-64 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 rounded-r-xl hover:bg-blue-600"
        >
          Search
        </button>
      </form>

      {/* Loading/Error */}
      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* Movies Grid */}
      <h1 className="mt-5 text-2xl font-semibold px-5">All Categories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-between px-4 gap-4">
        {movie.map((m) => (
          <div key={m.imdbID} className="px-6">
            <div className="font-semibold container mx-auto px-6 ring-1 rounded-xl mt-5 h-130">
              <img
                src={m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/300x450"}
                alt={m.Title}
                className="rounded-xl h-fill p-2 h-90"
              />
              <h1 className="font-semibold">Title: {m.Title}</h1>
              <h1>Year: {m.Year}</h1>
              <h1>Type: {m.Type}</h1>
              <div className="mt-3">
                <Link
                  to={`/movies/${m.imdbID}`}
                  className="bg-blue-200 ring-1 p-2 mt-2 rounded-xl"
                >
                  Read More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default All;
