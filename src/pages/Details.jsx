import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function Details() {
  const { imdbID } = useParams(); // ✅ Get the movie/series ID from the URL
  const [details, setDetails] = useState(null);

  const fetchDetails = async () => {
    try {
      // ✅ Use 'i=' to fetch details by IMDb ID
      const response = await fetch(
        `https://www.omdbapi.com/?i=${imdbID}&apikey=e3bc42be`
      );
      const data = await response.json();

      if (data.Response === "True") {
        setDetails(data);
      } else {
        console.error("No details found:", data.Error);
      }
    } catch (error) {
      console.error("Error fetching details:", error);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [imdbID]);

  if (!details) {
    return <p className="text-center mt-10 text-gray-500">Loading details...</p>;
  }

  return (
    <div className="container mx-auto p-6 ">
      <h1 className="text-3xl font-bold mb-4 text-center">{details.Title}</h1>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <img
          src={details.Poster !== "N/A" ? details.Poster : "https://via.placeholder.com/300"}
          alt={details.Title}
          className="w-64 h-96 object-cover rounded-lg shadow-lg"
        />
        <div>
          <p><strong>Year:</strong> {details.Year}</p>
          <p><strong>Genre:</strong> {details.Genre}</p>
          <p><strong>Language:</strong> {details.Language}</p>
          <p><strong>Runtime:</strong> {details.Runtime}</p>
          <p><strong>Plot:</strong> {details.Plot}</p>
          <p><strong>Actors:</strong> {details.Actors}</p>
          <p><strong>IMDB Rating:</strong> {details.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}

export default Details;
