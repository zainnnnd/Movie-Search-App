import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";
import axios from "axios";
import { useState } from "react";

function App(){

  const [movies, setMovies]=useState([]);
  const [loading, setLoading]=useState(false);
  const [error, setError]=useState("");
  const [selectedMovie, setSelectedMovie]=useState(null);

  async function searchMovie(movieName){
    try{
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=${movieName}`
      );
      if(response.data.Response==="True"){
        setMovies(response.data.Search);
      }else{
        setMovies([]);
        setError(response.data.Error);
      }
    }catch{
      setError("Something went wrong");
    }finally{
      setLoading(false);
    }
  }

  return(
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <Header />
        <SearchBar searchMovie={searchMovie} />
<MovieGrid
    movies={movies}
    loading={loading}
    error={error}
    setSelectedMovie={setSelectedMovie}
/>

{
    selectedMovie && (
        <MovieModal
            movie={selectedMovie}
            setSelectedMovie={setSelectedMovie}
        />
    )
}
      </div>
    </div>
  );
}
export default App;