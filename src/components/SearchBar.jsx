import { useState } from 'react'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import SearchIcon from '@mui/icons-material/Search'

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
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', gap: 1, mb: validationError ? 1 : 0 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search for a food... e.g. banana, oats"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            if (validationError) setValidationError('')
          }}
          error={!!validationError}
          helperText={validationError}
          size="medium"
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          startIcon={<SearchIcon />}
          sx={{ px: 3, flexShrink: 0 }}
        >
          Search
        </Button>
      </Box>
    </Box>
  )
}

export default SearchBar
