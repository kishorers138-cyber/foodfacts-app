import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'

function NutritionRow({ label, value, unit = '' }) {
  if (value === undefined || value === null) return null

  const displayValue = typeof value === 'number' ? value.toFixed(1) : value

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5 }}>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="body2" fontWeight={600} color="text.primary">
          {displayValue}
          {unit}
        </Typography>
      </Box>
      <Divider />
    </>
  )
}

export default NutritionRow
