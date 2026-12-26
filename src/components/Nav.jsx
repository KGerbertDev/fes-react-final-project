import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from '../assets/fes-logo.png'

const Nav = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    onSearch(searchTerm)
    navigate('/')
  }

  return (
    <nav>
      <div className="logo">
        <img src={logo} alt="Simplified Flix logo" className="logo__img" width="50" />
        <div className="logo__title"><span>Simplified</span> Flix</div>
      </div>
      <form className="search-form" id="searchForm" onSubmit={handleSubmit}>
        <div className="search-form__group">
          <input
            className="search-form__input"
            type="text"
            id="searchInput"
            placeholder="Search movies..."
            required
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <button className="search-form__button" type="submit" aria-label="Search">
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>
    </nav>
  )
}

export default Nav