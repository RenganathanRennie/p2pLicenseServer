import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, fetchApps, saveUser, saveApp, clearMessage } from '../userApp/userAppSlice.js';
import { Box, Typography, TextField, Button, Paper, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';

const UserAppView = () => {
    const dispatch = useDispatch();
    const { users, apps, loading, message } = useSelector(state => state.userApp);

    const [userForm, setUserForm] = useState({ name: '', email: '' });
    const [appForm, setAppForm] = useState({ name: '' });

    useEffect(() => {
        dispatch(fetchUsers());
        dispatch(fetchApps());
    }, [dispatch]);

    useEffect(() => {
        if (message) setTimeout(() => dispatch(clearMessage()), 4000);
    }, [message, dispatch]);

    const handleUserChange = e => setUserForm({ ...userForm, [e.target.name]: e.target.value });
    const handleAppChange = e => setAppForm({ ...appForm, [e.target.name]: e.target.value });

    const handleSaveUser = () => { dispatch(saveUser(userForm)); setUserForm({ name: '', email: '' }); };
    const handleSaveApp = () => { dispatch(saveApp(appForm)); setAppForm({ name: '' }); };

    return (
        <Box>
            <Paper sx={{ p: 2, mb: 3 }}>
                <Typography variant="h6">Register User</Typography>
                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                    <TextField name="name" label="Name" value={userForm.name} onChange={handleUserChange} />
                    <TextField name="email" label="Email" value={userForm.email} onChange={handleUserChange} />
                    <Button variant="contained" color="primary" onClick={handleSaveUser}>Save User</Button>
                </Box>
            </Paper>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Typography variant="h6">Add App</Typography>
                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                    <TextField name="name" label="App Name" value={appForm.name} onChange={handleAppChange} />
                    <Button variant="contained" color="primary" onClick={handleSaveApp}>Save App</Button>
                </Box>
            </Paper>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Typography variant="h6">Users List</Typography>
                <Table>
                    <TableHead>
                        <TableRow><TableCell>Name</TableCell><TableCell>Email</TableCell></TableRow>
                    </TableHead>
                    <TableBody>
                        {users.map(u => (
                            <TableRow key={u.userId}>
                                <TableCell>{u.name}</TableCell>
                                <TableCell>{u.email}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>

            <Paper sx={{ p: 2 }}>
                <Typography variant="h6">Apps List</Typography>
                <Table>
                    <TableHead>
                        <TableRow><TableCell>App Name</TableCell></TableRow>
                    </TableHead>
                    <TableBody>
                        {apps.map(a => (
                            <TableRow key={a.appId}><TableCell>{a.name}</TableCell></TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Box>
    );
};

export default UserAppView;
