import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { removeFromCart, updateQuantity } from './cartSlice'
import './CartDropdown.css'

interface CartDropdownProps {
  onClose: () => void
}

const CartDropdown: React.FC<CartDropdownProps> = ({ onClose }) => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const cartItems = useAppSelector((state) => state.cart.items)
  const totalPrice = useAppSelector((state) => state.cart.totalPrice)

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

  const handleGoToCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-dropdown">
        <div className="cart-dropdown-header">
          <h3>Shopping Cart</h3>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        <div className="cart-dropdown-empty">
          <p>Your cart is empty</p>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-dropdown">
      <div className="cart-dropdown-header">
        <h3>Shopping Cart</h3>
        <button className="close-button" onClick={onClose}>×</button>
      </div>
      
      <div className="cart-dropdown-items">
        {cartItems.map((item) => {
          const discountedPrice = item.product.price * (1 - item.product.discountPercentage / 100)
          const itemTotal = discountedPrice * item.quantity

          return (
            <div key={item.product.id} className="cart-item">
              <img 
                src={item.product.thumbnail} 
                alt={item.product.title}
                className="cart-item-image"
              />
              <div className="cart-item-details">
                <h4 className="cart-item-title">{item.product.title}</h4>
                <p className="cart-item-price">
                  {formatPrice(discountedPrice)} each
                </p>
                <div className="cart-item-quantity">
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
              </div>
              <div className="cart-item-total">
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
      
      <div className="cart-dropdown-footer">
        <div className="cart-total">
          <span className="total-label">Total:</span>
          <span className="total-price">{formatPrice(totalPrice)}</span>
        </div>
        <button className="checkout-button" onClick={handleGoToCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}

export default CartDropdown