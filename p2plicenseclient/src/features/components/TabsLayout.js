import React, { useState } from 'react';
import { Tabs, Tab, Box } from '@mui/material';
import License from '../license/LicenseView.jsx';
import UserAppView from '../userApp/UserAppView.js';

const TabsLayout = () => {
    const [tabIndex, setTabIndex] = useState(0);

    const handleTabChange = (event, newValue) => {
        setTabIndex(newValue);
    };

    return (
        <Box sx={{ width: '95%', mx: 'auto', mt: 3 }}>
            <Tabs value={tabIndex} onChange={handleTabChange} centered>
                <Tab label="Licenses" />
                <Tab label="Users & Apps" />
            </Tabs>

            <Box sx={{ mt: 3 }}>
                {tabIndex === 0 && <License />}
                {tabIndex === 1 && <UserAppView />}
            </Box>
        </Box>
    );
};

export default TabsLayout;

