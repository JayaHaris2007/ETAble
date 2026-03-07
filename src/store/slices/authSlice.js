import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: null,
    isAuthenticated: false,
    userType: null, // 'diner' or 'restaurant'
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload.user;
            state.isAuthenticated = true;
            state.userType = action.payload.userType;
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.userType = null;
        },
    },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
