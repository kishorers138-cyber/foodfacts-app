import { useState } from 'react'
import SearchBar from './components/SearchBar'
import FoodList from './components/FoodList'
import './App.css'

function App() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (query) => {
    setLoading(true)
    setHasSearched(true)

    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=10`
      const response = await fetch(url)
      const data = await response.json()

      const filteredProducts = (data.products || []).filter(
        (product) => product.product_name && product.product_name.trim() !== '',
      )

      setResults(filteredProducts)
    } catch (error) {
      console.error('Something went wrong:', error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <header className="header">
        <h1>🥗 FoodFacts</h1>
        <p>Search for a food to see nutrition info from Open Food Facts.</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="status-message">Loading...</p>}

      {!loading && !hasSearched && (
        <p className="status-message">
          Search for a food above to see its nutrition info.
        </p>
      )}

      {!loading && hasSearched && <FoodList products={results} />}
    </div>
  )
}

export default App


