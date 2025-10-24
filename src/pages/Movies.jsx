import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Movies() {
  const [movi, setMovi] = useState([]);
  const [search, setSearch] = useState(""); // store user input
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch movies by keyword
  const fetchMovies = async (keyword) => {
    if (!keyword) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(keyword)}&type=movie&apikey=e3bc42be`
      );
      const data = await res.json();
      if (data.Response === "True") {
        setMovi(data.Search);
      } else {
        setMovi([]);
        setError(data.Error);
      }
    } catch (err) {
      setError("Network error. Try again.");
    }
    setLoading(false);
  };

  // Initial fetch for default movies
  useEffect(() => {
    fetchMovies("movies"); // default keyword
  }, []);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    fetchMovies(search);
    setSearch("");
  };

  return (
    <div className="p-4">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="flex justify-center  mb-4">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
        {movi.map((m) => (
          <div
            key={m.imdbID}
            className="p-3 border rounded-lg shadow-md hover:shadow-xl transition"
          >
            <img
              src={
                m.Poster !== "N/A"
                  ? m.Poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={m.Title}
              className="w-full h-64 object-cover rounded-md"
            />
            <h1 className="font-semibold mt-2">Title: {m.Title}</h1>
            <h2>Year: {m.Year}</h2>
            <Link
              to={`/movies/${m.imdbID}`}
              className="bg-blue-200 ring-1 p-2 mt-2 inline-block rounded-xl"
            >
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
