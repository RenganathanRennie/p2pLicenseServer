import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = 'https://localhost:44375';

// Users
export const fetchUsers = createAsyncThunk('userApp/fetchUsers', async () => {
    const res = await axios.get(`${BASE_URL}/getuser`);
    return res.data;
});

export const saveUser = createAsyncThunk('userApp/saveUser', async (user) => {
    const res = await axios.post(`${BASE_URL}/users`, user);
    return res.data;
});

// Apps
export const fetchApps = createAsyncThunk('userApp/fetchApps', async () => {
    const res = await axios.get(`${BASE_URL}/getapp`);
    return res.data;
});

export const saveApp = createAsyncThunk('userApp/saveApp', async (app) => {
    const res = await axios.post(`${BASE_URL}/saveapp`, app);
    return res.data;
});

const userAppSlice = createSlice({
    name: 'userApp',
    initialState: {
        users: [],
        apps: [],
        loading: false,
        message: '',
    },
    reducers: {
        clearMessage: (state) => {
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            // Users
            .addCase(fetchUsers.pending, (state) => { state.loading = true; })
            .addCase(fetchUsers.fulfilled, (state, action) => { state.loading = false; state.users = action.payload; })
            .addCase(saveUser.fulfilled, (state, action) => { state.users.push(action.payload); state.message = 'User saved'; })
            // Apps
            .addCase(fetchApps.pending, (state) => { state.loading = true; })
            .addCase(fetchApps.fulfilled, (state, action) => { state.loading = false; state.apps = action.payload; })
            .addCase(saveApp.fulfilled, (state, action) => { state.apps.push(action.payload); state.message = 'App saved'; })
            .addMatcher(action => action.type.endsWith('/rejected'), (state, action) => { state.loading = false; state.message = action.error.message; });
    },
});

export const { clearMessage } = userAppSlice.actions;
export default userAppSlice.reducer;
