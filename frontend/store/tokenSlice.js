import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    activeToken: null,
    services: [],
    queue: [],
    loading: false,
    error: null,
};

const tokenSlice = createSlice({
    name: 'token',
    initialState,
    reducers: {
        setActiveToken: (state, action) => {
            state.activeToken = action.payload;
        },
        setServices: (state, action) => {
            state.services = action.payload;
        },
        setQueue: (state, action) => {
            state.queue = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
        clearActiveToken: (state) => {
            state.activeToken = null;
        },
    },
});

export const {
    setActiveToken,
    setServices,
    setQueue,
    setLoading,
    setError,
    clearActiveToken,
} = tokenSlice.actions;

export default tokenSlice.reducer;
