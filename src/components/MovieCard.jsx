import { motion } from "framer-motion";

function MovieCard({ movie, setSelectedMovie }) {

  return (

    <motion.div

      whileHover={{ scale: 1.05 }}

      whileTap={{ scale: 0.95 }}

      onClick={() => setSelectedMovie(movie)}

      className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl cursor-pointer"

    >

      <img

        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }

        alt={movie.Title}

        className="w-full h-[400px] object-cover"

      />

      <div className="p-4">

        <h2 className="text-xl font-bold">
          {movie.Title}
        </h2>

        <p className="text-gray-400 mt-2">
          {movie.Year}
        </p>

        <p className="text-cyan-400 mt-2 uppercase">
          {movie.Type}
        </p>

      </div>

    </motion.div>

  );

}

export default MovieCard;