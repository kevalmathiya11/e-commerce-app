import React from 'react'
import { useAppDispatch } from '../../store/hooks'
import { addToCart } from '../cart/cartSlice'
import { type Product } from './productsApi'
import './ProductGrid.css'

interface ProductGridProps {
  products: Product[]
  loading?: boolean
  error?: string
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, loading, error }) => {
  const dispatch = useAppDispatch()

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product))
  }
  if (loading) {
    return (
      <div className="product-grid-loading">
        <div className="loading-spinner">Loading products...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="product-grid-error">
        <p>Error loading products: {error}</p>
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="product-grid-empty">
        <p>No products found.</p>
      </div>
    )
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <div className="product-image-container">
            <img 
              src={product.thumbnail} 
              alt={product.title}
              className="product-image"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik04NSA4NUgxMTVWMTE1SDg1Vjg1WiIgZmlsbD0iIzlDQTNBRiIvPgo8L3N2Zz4K'
              }}
            />
          </div>
          <div className="product-info">
            <h3 className="product-title">{product.title}</h3>
            <p className="product-description">{product.description}</p>
            <div className="product-meta">
              <span className="product-category">{product.category}</span>
              <span className="product-rating">⭐ {product.rating}</span>
            </div>
            <div className="product-price-section">
              <span className="product-price">${product.price}</span>
              {product.discountPercentage > 0 && (
                <span className="product-discount">
                  {product.discountPercentage}% OFF
                </span>
              )}
            </div>
            <div className="product-stock">
              Stock: {product.stock} units
            </div>
            <button 
              className="add-to-cart-button"
              onClick={() => handleAddToCart(product)}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductGrid