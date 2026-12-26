import { useState } from 'react'

const MovieCard = ({ movie }) => {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className="movie-card">
      {imageFailed ? (
        <div className="movie-card__no-image">No image available</div>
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
    </div>
  )
}

export default MovieCard