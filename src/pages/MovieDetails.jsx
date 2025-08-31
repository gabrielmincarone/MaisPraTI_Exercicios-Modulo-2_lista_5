import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMovieDetails } from '../api/tmdb'
import Loading from '../components/Loading'
import { useFavorites } from "../hooks/useFavorites"
import '../styles/MovieDetails.css'

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { favorites, addFavorite, removeFavorite } = useFavorites()
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        const data = await getMovieDetails(id)
        setMovie(data);
        setIsFavorite(favorites.some(fav => fav.id === data.id))
      } catch (err) {
        setError('Erro ao carregar detalhes do filme.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    };

    fetchMovieDetails()
  }, [id, favorites])

  const handleFavoriteClick = () => {
    if (isFavorite) {
      removeFavorite(movie.id)
    } else {
      addFavorite(movie)
    }
    setIsFavorite(!isFavorite)
  }

  if (loading) return <Loading />
  if (error) return <div className="error-message">{error}</div>
  if (!movie) return <div>Filme não encontrado</div>

  return (
    <div className="movie-details-container">
      <button onClick={() => navigate(-1)} className="back-button">
        Voltar
      </button>

      <div className="movie-header">
        <div className="movie-poster">
          {movie.poster_path ? (
            <img 
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} 
              alt={movie.title} 
            />
          ) : (
            <div className="no-poster">Sem poster</div>
          )}
        </div>

        <div className="movie-info">
          <h1>{movie.title}</h1>
          <p className="tagline">{movie.tagline}</p>
          
          <div className="details-row">
            <span>{movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}</span>
            <span>•</span>
            <span>{movie.runtime} min</span>
            <span>•</span>
            <span>{movie.vote_average.toFixed(1)} ★</span>
          </div>

          <div className="genres">
            {movie.genres.map(genre => (
              <span key={genre.id} className="genre-tag">{genre.name}</span>
            ))}
          </div>

          <button 
            onClick={handleFavoriteClick}
            className={`favorite-button ${isFavorite ? 'active' : ''}`}
          >
            {isFavorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
          </button>
        </div>
      </div>

      <div className="movie-content">
        <section className="overview">
          <h2>Sinopse</h2>
          <p>{movie.overview || 'Sinopse não disponível.'}</p>
        </section>

        {movie.credits?.cast?.length > 0 && (
          <section className="cast">
            <h2>Elenco Principal</h2>
            <div className="cast-grid">
              {movie.credits.cast.slice(0, 10).map(person => (
                <div key={person.id} className="cast-member">
                  {person.profile_path ? (
                    <img 
                      src={`https://image.tmdb.org/t/p/w200${person.profile_path}`} 
                      alt={person.name} 
                    />
                  ) : (
                    <div className="no-photo">Sem foto</div>
                  )}
                  <p>{person.name}</p>
                  <p className="character">{person.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default MovieDetails