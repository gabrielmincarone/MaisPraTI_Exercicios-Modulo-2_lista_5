import { useState, useEffect } from 'react'

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([])

  // Carrega os favoritos do localStorage quando o hook é inicializado
  useEffect(() => {
    const savedFavorites = localStorage.getItem('tmdb-favorites')
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  // Salva os favoritos no localStorage sempre que mudam
  useEffect(() => {
    localStorage.setItem('tmdb-favorites', JSON.stringify(favorites))
  }, [favorites])

  const addFavorite = (movie) => {
    if (!favorites.some(fav => fav.id === movie.id)) {
      setFavorites([...favorites, movie])
    }
  }

  const removeFavorite = (movieId) => {
    setFavorites(favorites.filter(movie => movie.id !== movieId))
  }

  return { favorites, addFavorite, removeFavorite }
}

export default useFavorites