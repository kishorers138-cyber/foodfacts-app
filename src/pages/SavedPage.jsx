import { useNavigate } from 'react-router-dom'

function SavedPage({ saved, dispatch }) {
  const navigate = useNavigate()

  if (saved.length === 0) {
    return (
      <div className="page">
        <h2>Saved Items</h2>
        <p>You haven't saved anything yet. Search for a food and save it from the detail page.</p>
      </div>
    )
  }

  return (
    <div className="page">
      <h2>Saved Items ({saved.length})</h2>
      <div className="food-list saved-list">
        {saved.map((product) => (
          <article key={product.code} className="saved-item">
            <div>
              <h3>{product.product_name || 'Unknown Product'}</h3>
              <p className="food-card__brand">{product.brands || 'Unknown brand'}</p>
              <p className="detail-code">Barcode: {product.code}</p>
            </div>
            <div className="saved-actions">
              <button
                className="button button-secondary"
                onClick={() => navigate(`/product/${product.code}`)}
              >
                View Details
              </button>
              <button
                className="button button-primary"
                onClick={() => dispatch({ type: 'REMOVE', code: product.code })}
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default SavedPage
