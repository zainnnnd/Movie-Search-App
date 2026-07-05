import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";


function MovieModal({ movie, setSelectedMovie }) {
    const [details, setDetails]=useState(null);

   useEffect(() => {

    async function getMovieDetails() {

        const response = await axios.get(
            `https://www.omdbapi.com/?apikey=29457e7c&i=${movie.imdbID}`
        );

        setDetails(response.data);

    }

    getMovieDetails();

}, [movie]);

    if(!details){
            return(
                <h1 className="text-white text-center mt-20">
                    Loading...
                </h1>
            );
        }

    return (


        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

            <motion.div

                initial={{ scale: 0.5, opacity: 0 }}

                animate={{ scale: 1, opacity: 1 }}

                transition={{ duration: 0.4 }}

                className="bg-slate-900 rounded-3xl p-8 max-w-4xl w-[90%] relative"

            >

                <button

                    onClick={() => setSelectedMovie(null)}

                    className="absolute top-5 right-5 text-red-500 text-2xl"

                >

                    <FaTimes />

                </button>

                <div className="flex flex-col md:flex-row gap-8">

                    <img

                        src={movie.Poster}

                        alt={movie.Title}

                        className="w-72 rounded-2xl"

                    />

                    <div>

                        <h1 className="text-4xl font-bold text-cyan-400">

                            {movie.Title}

                        </h1>

                        <h2 className="mt-5">

                            📅 Year : {movie.Year}

                        </h2>

                        <h2 className="mt-3">

                            🎬 Type : {movie.Type}

                        </h2>

                        <h2 className="mt-3">

                            ⭐ IMDb ID : {movie.imdbID}

                        </h2>

                        <h2 className="mt-3">
    ⭐ IMDb Rating : {details.imdbRating}
</h2>

<h2 className="mt-3">
    🎭 Genre : {details.Genre}
</h2>

<h2 className="mt-3">
    🎬 Director : {details.Director}
</h2>

<h2 className="mt-3">
    👨 Actors : {details.Actors}
</h2>

<h2 className="mt-3">
    🌍 Language : {details.Language}
</h2>

<h2 className="mt-3">
    ⏳ Runtime : {details.Runtime}
</h2>

<h2 className="mt-3">
    🏆 Awards : {details.Awards}
</h2>

<p className="mt-5 text-gray-300 leading-7">
    {details.Plot}
</p>

                    </div>

                </div>

            </motion.div>

        </div>

    );

}

export default MovieModal;