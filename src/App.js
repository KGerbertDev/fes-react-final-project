import Nav from './components/Nav'
import MovieCard from './components/MovieCard'
import Footer from './components/Footer'
import './style.css';


const fakeMovies = [
  { imdbID: '1', Title: 'The Avengers', Year: '2012', Poster: 'https://placehold.co/300x450' },
  { imdbID: '2', Title: 'Iron Man', Year: '2008', Poster: 'https://placehold.co/300x450' },
]

function App() {
  return (
    <>
      <Nav />
      <div className="movies-grid">
        {fakeMovies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
      <Footer />
    </>
  );
}

export default App;
