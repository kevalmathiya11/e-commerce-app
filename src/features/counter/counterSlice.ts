// d:\Programming\e-commerce-app\src\features\counter\counterSlice.ts
import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'

export const fetchInitialCount = createAsyncThunk('counter/fetchInitial', async () => {
  const value = await Promise.resolve(0)
  return value
})

export interface CounterState {
  value: number
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
}

const initialState: CounterState = {
  value: 0,
  status: 'idle',
}

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment(state) {
      state.value += 1
    },
    decrement(state) {
      state.value -= 1
    },
    incrementByAmount(state, action: PayloadAction<number>) {
      state.value += action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInitialCount.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchInitialCount.fulfilled, (state, action: PayloadAction<number>) => {
        state.status = 'succeeded'
        state.value = action.payload
      })
      .addCase(fetchInitialCount.rejected, (state) => {
        state.status = 'failed'
      })
  },
})

export const { increment, decrement, incrementByAmount } = counterSlice.actions
export default counterSlice.reducer