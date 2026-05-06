import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import axios from 'axios'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import CircularProgress from '@mui/material/CircularProgress'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd'
import BookmarkRemoveIcon from '@mui/icons-material/BookmarkRemove'
import ErrorMessage from '../components/ErrorMessage'
import NutritionRow from '../components/NutritionRow'
import { addItem, removeItem } from '../store/savedSlice'

function DetailPage() {
  const dispatch = useDispatch()
  const savedItems = useSelector((state) => state.saved.items)
  const { barcode } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const product = location.state?.product

  const [loading, setLoading] = useState(!product)
  const [error, setError] = useState(null)
  const [detail, setDetail] = useState(product || null)

  const isSaved = savedItems.some((item) => item.code === barcode)

  useEffect(() => {
    if (product) return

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
        if (fetchedProduct) {
          setDetail(fetchedProduct)
        } else {
          setError('Product not found.')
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
  }, [barcode, product])

  const handleSaveToggle = () => {
    if (!detail) return

    if (isSaved) {
      dispatch(removeItem(barcode))
    } else {
      dispatch(addItem(detail))
    }
  }

  if (loading) {
    return (
      <Container sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress color="primary" />
      </Container>
    )
  }

  if (error) {
    return (
      <Container sx={{ py: 4 }}>
        <ErrorMessage message={error} />
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>
          Back
        </Button>
      </Container>
    )
  }

  if (!detail) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography>Product not found.</Typography>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mt: 2 }}>
          Back
        </Button>
      </Container>
    )
  }

  const { product_name, brands, image_small_url, nutriments } = detail

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        Back
      </Button>

      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', gap: 3, mb: 3, flexWrap: 'wrap' }}>
          {image_small_url && (
            <Box
              component="img"
              src={image_small_url}
              alt={product_name}
              sx={{ width: 160, height: 160, objectFit: 'contain' }}
            />
          )}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" gutterBottom fontWeight={600}>
              {product_name || 'Unknown Product'}
            </Typography>
            <Typography color="text.secondary" gutterBottom>
              {brands || 'Unknown Brand'}
            </Typography>
            <Button
              variant={isSaved ? 'outlined' : 'contained'}
              color={isSaved ? 'error' : 'primary'}
              startIcon={isSaved ? <BookmarkRemoveIcon /> : <BookmarkAddIcon />}
              onClick={handleSaveToggle}
              sx={{ mt: 2 }}
            >
              {isSaved ? 'Remove from Saved' : 'Save to My List'}
            </Button>
          </Box>
        </Box>

        <Typography variant="h6" gutterBottom fontWeight={600} sx={{ mt: 3, mb: 2 }}>
          Nutrition per 100g
        </Typography>

        <NutritionRow label="Calories" value={nutriments?.['energy-kcal_100g']} unit=" kcal" />
        <NutritionRow label="Protein" value={nutriments?.proteins_100g} unit="g" />
        <NutritionRow label="Carbohydrates" value={nutriments?.carbohydrates_100g} unit="g" />
        <NutritionRow label="Sugars" value={nutriments?.sugars_100g} unit="g" />
        <NutritionRow label="Fat" value={nutriments?.fat_100g} unit="g" />
        <NutritionRow label="Saturated Fat" value={nutriments?.['saturated-fat_100g']} unit="g" />
        <NutritionRow label="Fibre" value={nutriments?.fiber_100g} unit="g" />
        <NutritionRow label="Salt" value={nutriments?.salt_100g} unit="g" />
      </Paper>
    </Container>
  )
}

export default DetailPage
