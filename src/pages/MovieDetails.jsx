import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const MovieDetails = () => {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    async function fetchMovie() {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_KEY}&i=${id}`
      )
      const data = await response.json()
      setMovie(data)
    }
    fetchMovie()
  }, [id])

  if (!movie) {
    return <p>Loading...</p>
  }

  return (
   <div className="movie-details">
  <Link to="/" className="movie-details__back">← Back</Link>
  <div className="movie-details__row">
    {imageFailed ? (
  <div className="movie-card__poster-placeholder movie-details__img">
    No image available
  </div>
) : (
  <img
    className="movie-details__img"
    src={movie.Poster}
    alt={movie.Title}
    onError={() => setImageFailed(true)}
  />
)}
    <div className="movie-details__info">
      <h1>{movie.Title}</h1>
      <p>{movie.Year}</p>
      <p>{movie.Plot}</p>
    </div>
  </div>
</div>
  )
}

export default MovieDetails