import { Component } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

class ClassFoodCard extends Component {
  constructor(props) {
    super(props)
    this.state = {
      expanded: false,
    }
  }

  componentDidMount() {
    console.log('ClassFoodCard mounted:', this.props.product.product_name)
  }

  componentWillUnmount() {
    console.log('ClassFoodCard unmounting')
  }

  componentDidUpdate(prevProps) {
    if (prevProps.product.code !== this.props.product.code) {
      console.log('Product changed')
    }
  }

  toggleExpand = () => {
    this.setState({ expanded: !this.state.expanded })
  }

  render() {
    const { product } = this.props
    const { expanded } = this.state

    return (
      <Card onClick={this.toggleExpand} sx={{ cursor: 'pointer' }}>
        <CardContent>
          <Typography variant="h6">{product.product_name || 'Unknown'}</Typography>
          {expanded && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {product.brands || 'Unknown Brand'}
            </Typography>
          )}
        </CardContent>
      </Card>
    )
  }
}

export default ClassFoodCard
