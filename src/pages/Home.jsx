import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchMovies } from '../api/tmdb'
import MovieCard from '../components/MovieCard'
import Loading from '../components/Loading'
import '../styles/Home.css'

function Home() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return
    
    try {
      setLoading(true);
      setError(null);
      const data = await searchMovies(query, page)
      setMovies(data.results)
      setTotalPages(data.total_pages)
    } catch (err) {
      setError('Erro ao buscar filmes. Tente novamente.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return
    setPage(newPage)
  };

  useEffect(() => {
    if (query.trim()) {
      handleSearch({ preventDefault: () => {} })
    }
  }, [page])

  return (
    <div className="home-container">
      <h1>Buscar Filmes</h1>
      
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Digite o nome do filme"
        />
        <button type="submit">Buscar</button>
      </form>

      {loading && <Loading />}
      
      {error && <div className="error-message">{error}</div>}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onClick={() => navigate(`/movie/${movie.id}`)}
          />
        ))}
      </div>

      {movies.length > 0 && (
        <div className="pagination">
          <button 
            onClick={() => handlePageChange(page - 1)} 
            disabled={page === 1}
          >
            Anterior
          </button>
          <span>Página {page} de {totalPages}</span>
          <button 
            onClick={() => handlePageChange(page + 1)} 
            disabled={page === totalPages}
          >
            Próxima
          </button>
        </div>
      )}
    </div>
  )
}

export default Home