import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface AuthState {
  token: string | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialToken = typeof window !== 'undefined' ? localStorage.getItem('auth.token') : null

const initialState: AuthState = {
  token: initialToken,
  status: 'idle',
  error: null,
}

export const login = createAsyncThunk(
  'auth/login',
  async (
    credentials: { username: string; password: string },
    thunkApi
  ) => {
    try {
      const url = import.meta.env.DEV ? '/api/auth/login' : 'https://dummyjson.com/auth/login'
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...credentials, expiresInMins: 60 }),
      })
      const data = await res.json()
      if (!res.ok) {
        const message = (data && (data.message || data.error)) || 'Login failed'
        return thunkApi.rejectWithValue(message)
      }
      return { token: data.token as string }
    } catch {
      return thunkApi.rejectWithValue('Network error. Please try again.')
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null
      state.status = 'idle'
      state.error = null
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth.token')
      }
    },
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload
      if (typeof window !== 'undefined') {
        if (action.payload) {
          localStorage.setItem('auth.token', action.payload)
        } else {
          localStorage.removeItem('auth.token')
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<{ token: string }>) => {
        state.status = 'succeeded'
        state.token = action.payload.token
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth.token', action.payload.token)
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = (action.payload as string) || 'Login failed'
      })
  },
})

export const { logout, setToken } = authSlice.actions
export default authSlice.reducer