import React from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import TabsLayout from './features/components/TabsLayout';
import CssBaseline from '@mui/material/CssBaseline';

function App() {
    return (
        <Provider store={store}>
            <CssBaseline /> {/* MUI base styles */}
            <TabsLayout />   {/* Tabbed dashboard */}
        </Provider>
    );
}

export default App;
