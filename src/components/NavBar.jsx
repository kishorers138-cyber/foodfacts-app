import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Badge from '@mui/material/Badge'
import { NavLink as RouterNavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import BookmarkIcon from '@mui/icons-material/Bookmark'

function NavBar() {
  const savedCount = useSelector((state) => state.saved.items.length)

  return (
    <AppBar position="sticky" color="primary" elevation={0} sx={{ borderBottom: '1px solid #e2e8f0' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" fontWeight={800} sx={{ fontSize: '1.25rem' }}>
          🥗 FoodFacts
        </Typography>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Button
            color="inherit"
            component={RouterNavLink}
            to=""
            sx={{
              '&.active': { background: 'rgba(255, 255, 255, 0.15)' },
              textDecoration: 'none',
            }}
          >
            Search
          </Button>
          <Button
            color="inherit"
            component={RouterNavLink}
            to="/saved"
            startIcon={
              <Badge badgeContent={savedCount} color="secondary">
                <BookmarkIcon />
              </Badge>
            }
            sx={{
              '&.active': { background: 'rgba(255, 255, 255, 0.15)' },
              textDecoration: 'none',
            }}
          >
            Saved
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  )
}

export default NavBar
