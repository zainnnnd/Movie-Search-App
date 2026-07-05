import MovieCard from "./MovieCard";
import Loading from "./Loading";
import Error from "./Error";

function MovieGrid({ movies, loading, error, setSelectedMovie }) {

  if (loading) {

    return <Loading />;

  }

  if (error) {

    return <Error message={error} />;

  }

  return (

    <div className="grid md:grid-cols-4 gap-6">

      {

        movies.map((movie) => (

          <MovieCard
            key={movie.imdbID}
            movie={movie}
            setSelectedMovie={setSelectedMovie}
          />

        ))

      }

    </div>

  );

}

export default MovieGrid;