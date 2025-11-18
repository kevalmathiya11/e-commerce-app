import React, { useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { removeFromCart, updateQuantity, clearCart } from '../cart/cartSlice'
import { useNavigate } from 'react-router-dom'
import CheckoutForm, { type CheckoutFormData } from './CheckoutForm'
import './CheckoutPage.css'

const CheckoutPage: React.FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const cartItems = useAppSelector((state) => state.cart.items)
  const totalPrice = useAppSelector((state) => state.cart.totalPrice)
  const totalItems = useAppSelector((state) => state.cart.totalItems)

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(productId))
    } else {
      dispatch(updateQuantity({ productId, quantity: newQuantity }))
    }
  }

  const handleRemoveItem = (productId: number) => {
    dispatch(removeFromCart(productId))
  }

  const handleClearCart = () => {
    dispatch(clearCart())
  }

  const handleContinueShopping = () => {
    navigate('/')
  }

  const handleProceedToPayment = () => {
    setShowForm(true)
  }

  const handleFormSubmit = (formData: CheckoutFormData) => {
    console.log('Order submitted:', formData)
    console.log('Cart items:', cartItems)
    console.log('Total:', totalPrice)
    alert('Order placed successfully!')
    dispatch(clearCart())
    navigate('/')
  }

  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <div className="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z" />
              <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z" />
              <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6" />
            </svg>
          </div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items to your cart yet.</p>
          <button className="continue-shopping-button" onClick={handleContinueShopping}>
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-header">
          <h1>Checkout</h1>
          <button className="continue-shopping-link" onClick={handleContinueShopping}>
            ← Continue Shopping
          </button>
        </div>

        <div className="checkout-content">
          <div className="checkout-items">
            <div className="checkout-items-header">
              <h2>Order Summary ({totalItems} items)</h2>
              <button className="clear-cart-button" onClick={handleClearCart}>
                Clear Cart
              </button>
            </div>

            <div className="checkout-items-list">
              {cartItems.map((item) => {
                const discountedPrice = item.product.price * (1 - item.product.discountPercentage / 100)
                const itemTotal = discountedPrice * item.quantity

                return (
                  <div key={item.product.id} className="checkout-item">
                    <div className="checkout-item-image">
                      <img 
                        src={item.product.thumbnail} 
                        alt={item.product.title}
                      />
                    </div>
                    <div className="checkout-item-details">
                      <h3 className="checkout-item-title">{item.product.title}</h3>
                      <p className="checkout-item-category">{item.product.category}</p>
                      {item.product.discountPercentage > 0 && (
                        <div className="checkout-item-discount">
                          <span className="original-price">
                            ${item.product.price.toFixed(2)}
                          </span>
                          <span className="discount-badge">
                            {item.product.discountPercentage}% OFF
                          </span>
                        </div>
                      )}
                      <p className="checkout-item-price">
                        {formatPrice(discountedPrice)} each
                      </p>
                    </div>
                    <div className="checkout-item-quantity">
                      <button
                        className="quantity-button"
                        onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="quantity-text">{item.quantity}</span>
                      <button
                        className="quantity-button"
                        onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <div className="checkout-item-total">
                      <p className="item-total-price">{formatPrice(itemTotal)}</p>
                      <button
                        className="remove-button"
                        onClick={() => handleRemoveItem(item.product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="checkout-summary">
            <div className="summary-card">
              <h3>Order Total</h3>
              <div className="summary-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className="free-shipping">FREE</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span className="total-price">{formatPrice(totalPrice)}</span>
              </div>
              <button className="proceed-to-payment-button" onClick={handleProceedToPayment}>
                Proceed to Payment
              </button>
              <div className="payment-info">
                <p>🔒 Secure checkout powered by Stripe</p>
                <p>✓ 30-day return policy</p>
                <p>✓ Free shipping on all orders</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showForm && (
        <CheckoutForm
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
          totalAmount={totalPrice}
        />
      )}
    </div>
  )
}

export default CheckoutPage