import { createSlice } from "@reduxjs/toolkit"

const counterSlice = createSlice({
    name: "counter",

    initialState: {
        counter: 0,
    },

    reducers: {
        Increment: (state, payload) => {
            state.counter +=1
        },

        Decrement: (state, payload) => {
            state.counter -=1
        },
    }
})

export const { Increment, Decrement } = counterSlice.actions;
export default counterSlice.reducer;