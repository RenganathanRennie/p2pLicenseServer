import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = 'https://localhost:44375/api';

// --- Async Thunks ---
export const fetchLicenses = createAsyncThunk('license/fetchLicenses', async () => {
    const res = await axios.get(`${BASE_URL}/all`);
    return res.data;
});

export const registerLicense = createAsyncThunk('license/registerLicense', async (formData) => {
    const res = await axios.post(`${BASE_URL}/license`, formData);
    return res.data;
});

export const renewLicense = createAsyncThunk('license/renewLicense', async (licenseKey) => {
    const res = await axios.post(`${BASE_URL}/renew`, { licenseKey });
    return res.data;
});

export const deactivateLicense = createAsyncThunk('license/deactivateLicense', async (licenseKey) => {
    const res = await axios.post(`${BASE_URL}/deactivate`, { licenseKey });
    return res.data;
});

export const validateLicense = createAsyncThunk('license/validateLicense', async (licenseKey) => {
    const res = await axios.post(`${BASE_URL}/validate`, { licenseKey });
    return res.data;
});

// --- Slice ---
const licenseSlice = createSlice({
    name: 'license',
    initialState: {
        licenses: [],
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
            // Fetch
            .addCase(fetchLicenses.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchLicenses.fulfilled, (state, action) => {
                state.loading = false;
                state.licenses = action.payload;
            })
            // Register
            .addCase(registerLicense.fulfilled, (state, action) => {
                state.licenses.push(action.payload);
                state.message = 'License registered successfully.';
            })
            // Renew
            .addCase(renewLicense.fulfilled, (state, action) => {
                const index = state.licenses.findIndex(l => l.licenseKey === action.payload.licenseKey);
                if (index >= 0) state.licenses[index] = action.payload;
                state.message = 'License renewed successfully.';
            })
            // Deactivate
            .addCase(deactivateLicense.fulfilled, (state, action) => {
                const index = state.licenses.findIndex(l => l.licenseKey === action.payload.licenseKey);
                if (index >= 0) state.licenses[index] = action.payload;
                state.message = 'License deactivated.';
            })
            // Validate
            .addCase(validateLicense.fulfilled, (state, action) => {
                state.message = action.payload.isValid
                    ? 'License is valid.'
                    : 'License is invalid.';
            })
            .addMatcher(
                (action) => action.type.endsWith('/rejected'),
                (state, action) => {
                    state.loading = false;
                    state.message = action.error.message || 'Action failed.';
                }
            );
    },
});

export const { clearMessage } = licenseSlice.actions;
export default licenseSlice.reducer;
