import SearchBar from '../components/SearchBar'
import FoodList from '../components/FoodList'
import ErrorMessage from '../components/ErrorMessage'
import useFoodSearch from '../hooks/useFoodSearch'

function HomePage() {
  const { results, loading, error, hasSearched, searchFood } = useFoodSearch()

  return (
    <div className="page">
      <header className="page-header">
        <h2>Search Nutrition Info</h2>
        <p>Type a food name and click a card to see full nutrition details.</p>
      </header>

      <SearchBar onSearch={searchFood} />

      {error && <ErrorMessage message={error} />}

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

export default HomePage
