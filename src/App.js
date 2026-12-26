import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import MovieCard from './components/MovieCard'
import Controls from './components/Controls'
import Footer from './components/Footer'
import './style.css';


function App() {
  const [movies, setMovies] = useState([])

  async function fetchMovies(search) {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_KEY}&s=${search}`
    )
    const data = await response.json()
    setMovies(data.Search || [])
  }

  useEffect(() => {
    fetchMovies('marvel')
  }, [])
  return (
    <>
      <Nav onSearch={fetchMovies} />
      <main>
        <Controls />
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
