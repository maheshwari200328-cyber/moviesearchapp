import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Series() {
  const [series, setSeries] = useState([]);
  const [search, setSearch] = useState(""); // user input
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch series by keyword
  const fetchSeries = async (keyword) => {
    if (!keyword) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(keyword)}&type=series&apikey=e3bc42be`
      );
      const data = await res.json();
      if (data.Response === "True") {
        setSeries(data.Search);
      } else {
        setSeries([]);
        setError(data.Error);
      }
    } catch (err) {
      setError("Network error. Try again.");
    }
    setLoading(false);
  };

  // Initial fetch for default series
  useEffect(() => {
    fetchSeries("series"); // default keyword
  }, []);

  // Handle search form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    fetchSeries(search);
    setSearch("");
  };

  return (
    <div className="p-4">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="flex justify-center mb-4 ">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search series..."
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

      {/* Series Grid */}
      <h1 className="text-center text-2xl font-bold my-4">Series List</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {series.map((s) => (
          <div key={s.imdbID} className="shadow-lg rounded-lg p-2 text-center">
            <img
              src={s.Poster !== "N/A" ? s.Poster : "https://via.placeholder.com/200"}
              alt={s.Title}
              className="w-full h-64 object-cover rounded-md"
            />
            <h2 className="font-semibold mt-2">Title: {s.Title}</h2>
            <h3>Year: {s.Year}</h3>
            <div className="mt-2">
              <Link
                to={`/movies/${s.imdbID}`}
                className="bg-blue-200 ring-1 p-1 mt-1 rounded-xl"
              >
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Series;
