import { useState } from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ searchMovie }) {

  const [movie, setMovie] = useState("");

  return (

    <div className="flex gap-4 mb-10">

      <input
        type="text"
        placeholder="Search movie..."
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
        onKeyDown={(e) => {

          if (e.key === "Enter") {

            searchMovie(movie);

          }

        }}
        className="flex-1 p-4 rounded-2xl bg-slate-800 outline-none"
      />

      <button
        onClick={() => searchMovie(movie)}
        className="bg-cyan-500 px-6 rounded-2xl hover:scale-105 duration-300 flex items-center gap-2"
      >

        <FaSearch />

        Search

      </button>

    </div>

  );

}

export default SearchBar;