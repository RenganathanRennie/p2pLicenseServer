import { configureStore } from '@reduxjs/toolkit';
import licenseReducer from '../features/license/licenseSlice.js';
import userAppReducer from '../features/userApp/userAppSlice.js';

export const store = configureStore({
    reducer: {
        license: licenseReducer,
        userApp: userAppReducer,
    },
});
