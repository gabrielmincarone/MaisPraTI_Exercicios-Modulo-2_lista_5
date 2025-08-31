import { useNavigate } from 'react-router-dom'
import { useFavorites } from "../hooks/useFavorites"
import MovieCard from '../components/MovieCard'
import '../styles/Favorites.css'

function Favorites() {
  const { favorites } = useFavorites()
  const navigate = useNavigate()

  return (
    <div className="favorites-container">
      <h1>Meus Filmes Favoritos</h1>
      
      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <p>Você ainda não adicionou nenhum filme aos favoritos.</p>
          <button onClick={() => navigate('/')}>Buscar filmes</button>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              onClick={() => navigate(`/movie/${movie.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites