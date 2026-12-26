import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import MovieCard from './components/MovieCard'
import Controls from './components/Controls'
import Footer from './components/Footer'
import './style.css';


function App() {
  const [movies, setMovies] = useState([])
  const [showing, setShowing] = useState('')
  const [sort, setSort] = useState('default')

  async function fetchMovies(search) {
    setShowing(search)
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_KEY}&s=${search}`
    )
    const data = await response.json()
    setMovies(data.Search || [])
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
    <>
      <Nav onSearch={fetchMovies} />
      <main>
        <Controls showing={showing} sort={sort} onSort={setSort} />
        <div className="movies-grid">
          {sortedMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
