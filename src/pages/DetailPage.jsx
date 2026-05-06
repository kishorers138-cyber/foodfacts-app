import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import ErrorMessage from '../components/ErrorMessage'

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const isSaved = saved.some((item) => item.code === barcode)

  useEffect(() => {
    let cancelled = false

    const fetchProduct = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`,
        )

        if (cancelled) return

        const fetchedProduct = response.data?.product

        if (!fetchedProduct) {
          setError('Product not found.')
          setProduct(null)
        } else {
          setProduct(fetchedProduct)
        }
      } catch (err) {
        if (cancelled) return

        if (err.response) {
          setError(`Server error: ${err.response.status}. Please try again.`)
        } else if (err.request) {
          setError('Network error. Check your connection and try again.')
        } else {
          setError('Could not load product details. Please try again.')
        }
        setProduct(null)
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [barcode])

  const handleSaveToggle = () => {
    if (!product) return

    if (isSaved) {
      dispatch({ type: 'REMOVE', code: barcode })
    } else {
      dispatch({ type: 'ADD', product })
    }
  }

  const nutriments = product?.nutriments || {}

  if (loading) {
    return (
      <div className="page">
        <p className="status-message">Loading product details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page">
        <ErrorMessage message={error} />
        <button className="button" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="page">
        <p className="status-message">Product not found.</p>
        <button className="button" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>
    )
  }

  return (
    <div className="page detail-page">
      <div className="detail-top">
        <button className="button button-secondary" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <button className="button button-primary" onClick={handleSaveToggle}>
          {isSaved ? '★ Remove from Saved' : '☆ Save to My List'}
        </button>
      </div>

      <div className="detail-header">
        {product.image_small_url ? (
          <img src={product.image_small_url} alt={product.product_name || 'Product image'} />
        ) : (
          <div className="food-card__image-fallback">No image available</div>
        )}

        <div className="detail-meta">
          <h2>{product.product_name || 'Unknown Product'}</h2>
          <p className="food-card__brand">{product.brands || 'Unknown brand'}</p>
          <p>{product.generic_name || product.categories || 'No additional description available.'}</p>
          <p className="detail-code">Barcode: {product.code}</p>
        </div>
      </div>

      <section className="nutrition-table">
        <h3>Nutrition per 100g</h3>
        <div className="nutrition-grid">
          <div>
            <span>Calories</span>
            <strong>{nutriments?.['energy-kcal_100g'] ?? 'N/A'} kcal</strong>
          </div>
          <div>
            <span>Protein</span>
            <strong>{nutriments?.proteins_100g ?? 'N/A'} g</strong>
          </div>
          <div>
            <span>Carbs</span>
            <strong>{nutriments?.carbohydrates_100g ?? 'N/A'} g</strong>
          </div>
          <div>
            <span>Fat</span>
            <strong>{nutriments?.fat_100g ?? 'N/A'} g</strong>
          </div>
          <div>
            <span>Sugars</span>
            <strong>{nutriments?.sugars_100g ?? 'N/A'} g</strong>
          </div>
          <div>
            <span>Fiber</span>
            <strong>{nutriments?.fiber_100g ?? 'N/A'} g</strong>
          </div>
          <div>
            <span>Salt</span>
            <strong>{nutriments?.salt_100g ?? 'N/A'} g</strong>
          </div>
          <div>
            <span>Energy</span>
            <strong>{nutriments?.energy_100g ?? 'N/A'} kJ</strong>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DetailPage
