import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import FoodCard from './FoodCard'

function FoodList({ products }) {
  if (products.length === 0) {
    return <Typography color="text.secondary" sx={{ mt: 2 }}>No results found. Try a different search.</Typography>
  }

  return (
    <Grid container spacing={3} sx={{ mt: 1 }}>
      {products.map((product) => (
        <Grid item xs={12} sm={6} md={4} key={product.code ?? product._id ?? product.id}>
          <FoodCard product={product} />
        </Grid>
      ))}
    </Grid>
  )
}

export default FoodList
