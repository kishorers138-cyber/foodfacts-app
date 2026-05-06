function FoodCard({ product }) {
  const { product_name, brands, nutriments, image_small_url } = product
  const calories = nutriments?.['energy-kcal_100g']
  const protein = nutriments?.proteins_100g
  const carbs = nutriments?.carbohydrates_100g
  const fat = nutriments?.fat_100g

  return (
    <article className="food-card">
      {image_small_url ? (
        <img src={image_small_url} alt={product_name || 'Food product'} />
      ) : (
        <div className="food-card__image-fallback">No image available</div>
      )}

      <div className="food-card__content">
        <h2>{product_name || 'Unknown Product'}</h2>
        <p className="food-card__brand">{brands || 'Unknown brand'}</p>

        <div className="food-card__nutrients">
          <p>Calories: {calories ?? 'N/A'} kcal</p>
          <p>Protein: {protein ?? 'N/A'} g</p>
          <p>Carbs: {carbs ?? 'N/A'} g</p>
          <p>Fat: {fat ?? 'N/A'} g</p>
        </div>
      </div>
    </article>
  )
}

export default FoodCard
