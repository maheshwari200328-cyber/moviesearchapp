import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Episodes() {
  const [epis, setEpisode] = useState([]);
  const [search, setSearch] = useState(""); // search input
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch episodes by series IMDb ID or title
  const fetchEpisodes = async (seriesID = "tt0944947") => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?i=${seriesID}&Season=1&apikey=e3bc42be`
      );
      const result = await response.json();

      if (result.Response === "True") {
        // Fetch details for each episode to get posters
        const detailedEpisodes = await Promise.all(
          result.Episodes.map(async (ep) => {
            const details = await fetch(
              `https://www.omdbapi.com/?i=${ep.imdbID}&apikey=e3bc42be`
            );
            const data = await details.json();
            return {
              ...ep,
              Poster: data.Poster,
              Year: data.Year,
            };
          })
        );

        setEpisode(detailedEpisodes);
      } else {
        setEpisode([]);
        setError(result.Error);
      }
    } catch (err) {
      setError("Error fetching episodes");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEpisodes(); // default fetch
  }, []);

  // Handle search form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;

    setLoading(true);
    setError("");

    try {
      // Search series by title first
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(search)}&type=series&apikey=e3bc42be`
      );
      const data = await res.json();
      if (data.Response === "True" && data.Search.length > 0) {
        // Take the first matching series and fetch its episodes
        fetchEpisodes(data.Search[0].imdbID);
      } else {
        setEpisode([]);
        setError("No series found");
      }
    } catch (err) {
      setError("Network error");
    }

    setSearch(""); // clear input
    setLoading(false);
  };

  return (
    <div className="p-4">
      {/* Search Form */}

      <form onSubmit={handleSubmit} className="flex justify-center   mb-4">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search series..."
          className="bg-white p-3 rounded-l-xl w-64 focus:outline-none "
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

      {/* Episodes Grid */}
      <h1 className="text-2xl font-bold my-4 text-center">Episodes</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {epis.map((ep) => (
          <div
            key={ep.imdbID}
            className="p-3 border rounded-lg shadow-md hover:shadow-xl transition"
          >
            <img
              src={
                ep.Poster && ep.Poster !== "N/A"
                  ? ep.Poster
                  : "https://via.placeholder.com/300x450?text=No+Poster"
              }
              alt={ep.Title}
              className="w-full h-64 object-cover rounded-md"
            />
            <h2 className="font-semibold mt-2">{ep.Title}</h2>
            <p>Episode: {ep.Episode}</p>
            <p>Released: {ep.Released}</p>
            <div className="mt-2">
              <Link
                to={`/movies/${ep.imdbID}`}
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

export default Episodes;
