import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')
  const [validationError, setValidationError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      setValidationError('Please enter a food name to search.')
      return
    }

    if (trimmedQuery.length < 2) {
      setValidationError('Search must be at least 2 characters.')
      return
    }

    setValidationError('')
    onSearch(trimmedQuery)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrap">
        <input
          type="text"
          placeholder="Search for a food..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            if (validationError) setValidationError('')
          }}
        />
        <button type="submit">Search</button>
      </div>
      {validationError && <p className="validation-error">{validationError}</p>}
    </form>
  )
}

export default SearchBar
