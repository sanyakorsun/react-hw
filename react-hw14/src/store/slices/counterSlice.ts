import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


interface CounterState {
  action: string,
  value: number
}

const initialState: CounterState = {
    action: "",
    value: 0,
}

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment(state) {
      state.value += 1
      state.action = "increment"
    },
    decrement(state) {
      state.value -= 1
      state.action = "decrement"
    },

    incrementByAmount(state, action: PayloadAction<number>) {
      state.value += action.payload
      state.action = "increment"
    },

    reset() {
      return initialState
    }
  }
})

export const { increment, decrement, reset, incrementByAmount } = counterSlice.actions

export default counterSlice.reducer