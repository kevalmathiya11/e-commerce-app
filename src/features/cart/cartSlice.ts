import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { type Product } from '../products/productsApi'

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartState {
  items: CartItem[]
  totalItems: number
  totalPrice: number
}

const initialState: CartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(item => item.product.id === action.payload.id)
      
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({
          product: action.payload,
          quantity: 1
        })
      }
      
      state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalPrice = state.items.reduce((total, item) => {
        const discountedPrice = item.product.price * (1 - item.product.discountPercentage / 100)
        return total + (discountedPrice * item.quantity)
      }, 0)
    },
    
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.product.id !== action.payload)
      state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalPrice = state.items.reduce((total, item) => {
        const discountedPrice = item.product.price * (1 - item.product.discountPercentage / 100)
        return total + (discountedPrice * item.quantity)
      }, 0)
    },
    
    updateQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const item = state.items.find(item => item.product.id === action.payload.productId)
      
      if (item) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter(item => item.product.id !== action.payload.productId)
        } else {
          item.quantity = action.payload.quantity
        }
        
        state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0)
        state.totalPrice = state.items.reduce((total, item) => {
          const discountedPrice = item.product.price * (1 - item.product.discountPercentage / 100)
          return total + (discountedPrice * item.quantity)
        }, 0)
      }
    },
    
    clearCart: (state) => {
      state.items = []
      state.totalItems = 0
      state.totalPrice = 0
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions

export default cartSlice.reducer