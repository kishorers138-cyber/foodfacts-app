import { useReducer } from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import SavedPage from './pages/SavedPage'
import './App.css'

function savedReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.some((item) => item.code === action.product.code)
      return exists ? state : [...state, action.product]
    }
    case 'REMOVE':
      return state.filter((item) => item.code !== action.code)
    default:
      return state
  }
}

function App() {
  const [saved, dispatch] = useReducer(savedReducer, [])

  return (
    <div>
      <NavBar savedCount={saved.length} />
      <main className="app-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/product/:barcode"
            element={<DetailPage saved={saved} dispatch={dispatch} />}
          />
          <Route path="/saved" element={<SavedPage saved={saved} dispatch={dispatch} />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
