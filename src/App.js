import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import MovieCard from './components/MovieCard'
import Controls from './components/Controls'
import Footer from './components/Footer'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MovieDetails from './pages/MovieDetails'
import './style.css';


function App() {
  const [movies, setMovies] = useState([])
  const [showing, setShowing] = useState('')
  const [sort, setSort] = useState('default')
  const [loading, setLoading] = useState(true)

  async function fetchMovies(search) {
    setLoading(true)
    setShowing(search)
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_KEY}&s=${search}`
    )
    const data = await response.json()
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setMovies(data.Search || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchMovies('marvel')
  }, [])

  const sortedMovies = [...movies]

  if (sort === 'a-z') {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title))
  }
  if (sort === 'z-a') {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title))
  }
  if (sort === 'newest') {
    sortedMovies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year))
  }
  if (sort === 'oldest') {
    sortedMovies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year))
  }
  return (
    <Router>
      <Nav onSearch={fetchMovies} />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <Controls showing={showing} sort={sort} onSort={setSort} />
              <div className="movies-grid">
                {loading
                  ? new Array(10).fill(0).map((_, index) => (
                    <div className="movie-card movie-card--skeleton" key={index}>
                      <div className="movie-card__img--skeleton"></div>
                      <div className="movie-card__title--skeleton"></div>
                      <div className="movie-card__year--skeleton"></div>
                    </div>
                  ))
                  : sortedMovies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                  ))}
              </div>

            </>
          } />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
