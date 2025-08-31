import { useState } from 'react'
import { useFavorites } from '../hooks/useFavorites'

function MovieCard({ movie, onClick }) {
  const { favorites, addFavorite, removeFavorite } = useFavorites()
  const [isFavorite, setIsFavorite] = useState(
    favorites.some(fav => fav.id === movie.id)
  )

  const handleFavoriteClick = (e) => {
    e.stopPropagation()
    if (isFavorite) {
      removeFavorite(movie.id)
    } else {
      addFavorite(movie)
    }
    setIsFavorite(!isFavorite)
  }

  return (
    <div className="movie-card" onClick={onClick}>
      {movie.poster_path ? (
        <img 
          src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} 
          alt={movie.title} 
        />
      ) : (
        <div className="no-poster">Sem poster</div>
      )}
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}</p>
        <button 
          onClick={handleFavoriteClick}
          className={isFavorite ? 'favorite active' : 'favorite'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
    </div>
  )
}

export default MovieCard