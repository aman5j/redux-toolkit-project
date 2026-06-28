import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    users : [],
}

const userSlice = createSlice({
    name : "users",
    initialState,

    reducers: {
        addUser : (state, action) => {
            state.users.push(action.payload);
        },

        deleteUser : (state, action) => {
            state.users = state.users.filter(
                user => user.id !== action.payload
            );
        },

        updateUser : (state, action) => {
            const { id, name } = action.payload;

            const user = state.users.find(
                user => user.id === id
            );

            if (user) {
                user.name = name;
            }
        },
    },
})

export const {
    addUser,
    deleteUser,
    updateUser,
} = userSlice.actions

export default userSlice.reducer;