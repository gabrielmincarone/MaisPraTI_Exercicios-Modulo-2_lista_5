import { useState } from "react"
import { testAllAPIs } from "../services/api_tmdb"

function APITester() {
  const [testing, setTesting] = useState(false)
  const [result, setResult] = useState('')
  const [testData, setTestData] = useState(null)

  const runTest = async () => {
    setTesting(true)
    setResult('Testando conexão com as APIs...')
    
    const success = await testAllAPIs()
    
    if (success) {
      setResult('Todas as APIs estão conectadas e funcionando!')
    } else {
      setResult('Alguma API falhou. Verifique o console para detalhes.')
    }
    
    setTesting(false)
  };

  const testSearch = async () => {
    try {
      setTesting(true)
      const data = await searchMovies('avatar')
      setTestData(data)
      setResult(`Busca OK: ${data.total_results} resultados encontrados`)
    } catch (error) {
      setResult(`Erro na busca: ${error.message}`)
    }
    setTesting(false)
  };

  const testDetails = async () => {
    try {
      setTesting(true)
      const data = await getMovieDetails(19995) // ID do Avatar
      setTestData(data)
      setResult(`Detalhes OK: ${data.title}`)
    } catch (error) {
      setResult(`Erro nos detalhes: ${error.message}`)
    }
    setTesting(false)
  }

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial', 
      border: '1px solid #ccc', 
      borderRadius: '8px',
      margin: '20px',
      backgroundColor: '#f9f9f9'
    }}>
      <h2>🔌 Teste de Conexão com APIs</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <button 
          onClick={runTest} 
          disabled={testing}
          style={{ 
            marginRight: '10px', 
            padding: '10px 15px',
            backgroundColor: testing ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: testing ? 'not-allowed' : 'pointer'
          }}
        >
          {testing ? 'Testando...' : 'Testar Todas as APIs'}
        </button>
        
        <button 
          onClick={testSearch} 
          disabled={testing}
          style={{ 
            marginRight: '10px', 
            padding: '10px 15px',
            backgroundColor: testing ? '#ccc' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: testing ? 'not-allowed' : 'pointer'
          }}
        >
          Testar Busca
        </button>
        
        <button 
          onClick={testDetails} 
          disabled={testing}
          style={{ 
            padding: '10px 15px',
            backgroundColor: testing ? '#ccc' : '#17a2b8',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: testing ? 'not-allowed' : 'pointer'
          }}
        >
          Testar Detalhes
        </button>
      </div>
      
      <div style={{ 
        padding: '10px', 
        backgroundColor: result.includes('✅') ? '#d4edda' : '#f8d7da',
        border: `1px solid ${result.includes('✅') ? '#c3e6cb' : '#f5c6cb'}`,
        borderRadius: '4px',
        color: result.includes('✅') ? '#155724' : '#721c24',
        marginBottom: '15px'
      }}>
        {testing ? '⏳ Conectando com as APIs...' : result}
      </div>
      
      {testData && (
        <div style={{ 
          padding: '10px', 
          backgroundColor: '#fff',
          border: '1px solid #ddd',
          borderRadius: '4px',
          fontSize: '12px',
          maxHeight: '200px',
          overflow: 'auto'
        }}>
          <strong>Dados retornados:</strong>
          <pre>{JSON.stringify(testData, null, 2)}</pre>
        </div>
      )}
      
      <div style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
        <p><strong>Dica:</strong> Abra o console do navegador (F12) para ver logs detalhados.</p>
      </div>
    </div>
  )
}

export default APITester