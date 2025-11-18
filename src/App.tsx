import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import { useAppDispatch, useAppSelector } from './store/hooks'
import {fetchInitialCount } from './features/counter/counterSlice'
import LoginForm from './features/auth/LoginForm'
import { } from './features/auth/authSlice'
import HomePage from './features/products/HomePage'
import CheckoutPage from './features/checkout/CheckoutPage'

function App() {
  const dispatch = useAppDispatch()
  // const count = useAppSelector((state) => state.counter.value)
  const token = useAppSelector((state) => state.auth.token)

  useEffect(() => {
    dispatch(fetchInitialCount())
  }, [dispatch])

  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/login" element={!token ? <LoginForm /> : <Navigate to="/" replace />} />
          <Route path="/" element={token ? <HomePage /> : <Navigate to="/login" replace />} />
          <Route path="/checkout" element={token ? <CheckoutPage /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
