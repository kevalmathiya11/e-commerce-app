import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { login } from './authSlice'
import './LoginForm.css'

function LoginForm() {
  const dispatch = useAppDispatch()
  const status = useAppSelector((s) => s.auth.status)
  const error = useAppSelector((s) => s.auth.error)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const canSubmit = username.trim().length > 0 && password.trim().length > 0 && status !== 'loading'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (canSubmit) {
      dispatch(login({ username, password }))
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Login</h2>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>
          {error && (
            <div className="login-error">{error}</div>
          )}
          <button className="login-submit" type="submit" disabled={!canSubmit}>
            {status === 'loading' ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className="login-note">
          Uses DummyJSON auth API. Tokens are stored locally.
        </p>
      </div>
    </div>
  )
}

export default LoginForm