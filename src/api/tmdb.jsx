import axios from 'axios'

// Configuração base do axios
const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlNTVlM2Q1NDU3ZDUwZTk0YWQ0NDkzYWYzNGQxYTRhNCIsIm5iZiI6MTc1NTA0Mzg2NC40MDgsInN1YiI6IjY4OWJkODE4YTc2OTBhOGUwODZkNzZhYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.M8GtB8U9yN3TpWgLOGxR9ld3qQRiEd__wesKueQ2Dtg'
  }
});

// API BUSCAR FILME
export const searchMovies = async (query, page = 1) => {
  try {
    const response = await api.get('/search/movie', {
      params: {
        query: query,
        include_adult: false,
        language: 'pt-BR',
        page: page
      }
    });
    return response.data;
  } catch (error) {
    console.error("Erro searchMovies: ", error)
    throw error;
  }
};

// API DETALHES DO FILME
export const getMovieDetails = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}`, {
      params: {
        language: 'pt-BR'
      }
    })
    return response.data
  } catch (error) {
    console.error("Erro moviesDetails: ", error)
    throw error
  }
}

// API IMAGENS DO FILME
export const getMovieImages = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}/images`)
    return response.data;
  } catch (error) {
    console.error("Erro moviesImages: ", error)
    throw error
  }
}

// API CRÉDITOS DO FILME
export const getMovieCredits = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}/credits`, {
      params: {
        language: 'pt-BR'
      }
    })
    return response.data
  } catch (error) {
    console.error("Erro moviesCredits: ", error)
    throw error
  }
};

// API DATA DE LANÇAMENTO
export const getReleaseDates = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}/release_dates`)
    return response.data
  } catch (error) {
    console.error("Erro releaseDates: ", error)
    throw error
  }
}

// API AVALIAÇÕES
export const getMovieReviews = async (movieId, page = 1) => {
  try {
    const response = await api.get(`/movie/${movieId}/reviews`, {
      params: {
        language: 'pt-BR',
        page: page
      }
    });
    return response.data
  } catch (error) {
    console.error("Erro moviesReview: ", error)
    throw error
  }
}

// Função para testar todas as APIs
export const testAllAPIs = async () => {
  console.log('Testando todas as APIs...')
  
  try {
    // Testar busca
    console.log('1. Testando busca...')
    const searchResult = await searchMovies('homem aranha')
    console.log('Busca funcionou:', searchResult.results.length + ' resultados')
    
    if (searchResult.results.length > 0) {
      const firstMovieId = searchResult.results[0].id
      
      // Testar detalhes
      console.log('2. Testando detalhes...')
      const details = await getMovieDetails(firstMovieId)
      console.log('Detalhes funcionaram:', details.title)
      
      // Testar outras APIs
      console.log('3. Testando imagens...')
      const images = await getMovieImages(firstMovieId)
      console.log('Imagens funcionaram:', images.posters.length + ' posters')
      
      console.log('4. Testando créditos...')
      const credits = await getMovieCredits(firstMovieId)
      console.log('Créditos funcionaram:', credits.cast.length + ' atores')
      
      console.log('5. Testando datas de lançamento...')
      const releases = await getReleaseDates(firstMovieId)
      console.log('Datas de lançamento funcionaram')
      
      console.log('6. Testando reviews...')
      const reviews = await getMovieReviews(firstMovieId)
      console.log('Reviews funcionaram:', reviews.results.length + ' reviews')
      
      console.log('Todas as APIs estão funcionando corretamente!')
      return true
    }
    
  } catch (error) {
    console.error('Erro no teste das APIs:', error.message)
    return false
  }
}

export default api