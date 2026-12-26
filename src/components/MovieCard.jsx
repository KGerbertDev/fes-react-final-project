import { useState } from 'react'
import { Link } from 'react-router-dom'

const MovieCard = ({ movie }) => {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      {imageFailed ? (
        <div className="movie-card__poster-placeholder">No image available</div>
      ) : (
        <img
          className="movie-card__img"
          src={movie.Poster}
          alt={movie.Title}
          onError={() => setImageFailed(true)}
        />
      )}
      <h2 className="movie-card__title">{movie.Title}</h2>
      <p className="movie-card__year">{movie.Year}</p>
    </Link>
  )
}

export default MovieCard