import { useNavigate } from 'react-router-dom'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import CardActionArea from '@mui/material/CardActionArea'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'

function FoodCard({ product }) {
  const navigate = useNavigate()
  const { product_name, brands, nutriments, image_small_url, code } = product
  const calories = nutriments?.['energy-kcal_100g']

  const handleClick = () => {
    if (code) {
      navigate(`/product/${code}`, { state: { product } })
    }
  }

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea onClick={handleClick} sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {image_small_url ? (
          <CardMedia
            component="img"
            height="160"
            image={image_small_url}
            alt={product_name || 'Food product'}
            sx={{ objectFit: 'contain', p: 1 }}
          />
        ) : (
          <div style={{ height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5', width: '100%' }}>
            <Typography color="textSecondary" variant="body2">
              No image
            </Typography>
          </div>
        )}
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            {product_name || 'Unknown Product'}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {brands || 'Unknown Brand'}
          </Typography>
          {calories && (
            <Chip
              label={`${Math.round(calories)} kcal / 100g`}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ mt: 1 }}
            />
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default FoodCard
