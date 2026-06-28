import { configureStore } from "@reduxjs/toolkit"
import userReduce from "../features/users/userSlice.js"

export const store = configureStore ({
    reducer : {
        users : userReduce,
    },
});