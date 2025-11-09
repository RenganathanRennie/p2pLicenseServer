import React from 'react';
import {
    Box,
    Typography,
    TextField,
    Button,
    Paper,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    IconButton,
    CircularProgress,
} from '@mui/material';
import ReplayIcon from '@mui/icons-material/Replay';
import BlockIcon from '@mui/icons-material/Block';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const LicenseView = ({
    licenses,
    loading,
    message,
    licenseKey,
    formData,
    onChangeForm,
    onChangeKey,
    onRegister,
    onRenew,
    onDeactivate,
    onValidate,
}) => {
    return (
        <Box sx={{ p: 4, maxWidth: 900, mx: 'auto', color: '#333' }}>
            <Typography variant="h4" gutterBottom color="primary">
                License Management
            </Typography>

            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6">Register New User</Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 2 }}>
                    <TextField
                        name="name"
                        label="Name"
                        value={formData?.name}
                        onChange={onChangeForm}
                        sx={{ flexGrow: 1 }}
                    />
                    <TextField
                        name="email"
                        label="Email"
                        value={formData?.email}
                        onChange={onChangeForm}
                        sx={{ flexGrow: 1 }}
                    />
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={onRegister}
                        sx={{ minWidth: 120 }}
                    >
                        Register
                    </Button>
                </Box>
            </Paper>

            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6">License Actions</Typography>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 2 }}>
                    <TextField
                        label="License Key"
                        value={licenseKey}
                        onChange={onChangeKey}
                        sx={{ flexGrow: 1 }}
                    />
                    <Button
                        variant="outlined"
                        color="success"
                        onClick={() => onValidate()}
                        startIcon={<CheckCircleIcon />}
                    >
                        Validate
                    </Button>
                    <Button
                        variant="outlined"
                        color="warning"
                        onClick={() => onRenew()}
                        startIcon={<ReplayIcon />}
                    >
                        Renew
                    </Button>
                    <Button
                        variant="outlined"
                        color="error"
                        onClick={() => onDeactivate()}
                        startIcon={<BlockIcon />}
                    >
                        Deactivate
                    </Button>
                </Box>
            </Paper>

            {message && (
                <Typography
                    variant="subtitle1"
                    sx={{ mb: 3, color: 'green', textAlign: 'center' }}
                >
                    {message}
                </Typography>
            )}

            <Typography variant="h6" gutterBottom>
                Existing Licenses
            </Typography>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <Table component={Paper}>
                    <TableHead>
                        <TableRow>
                            <TableCell>License Key</TableCell>
                            <TableCell>User</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Expiry Date</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {licenses?.length ? (
                            licenses?.map((lic) => (
                                <TableRow key={lic.licenseKey}>
                                    <TableCell>{lic.licenseKey}</TableCell>
                                    <TableCell>{lic.userName}</TableCell>
                                    <TableCell>{lic.isActive ? 'Active' : 'Inactive'}</TableCell>
                                    <TableCell>
                                        {lic.expiryDate
                                            ? new Date(lic.expiryDate).toLocaleDateString()
                                            : '-'}
                                    </TableCell>
                                    <TableCell align="center">
                                        <IconButton
                                            color="success"
                                            onClick={() => onValidate(lic.licenseKey)}
                                        >
                                            <CheckCircleIcon />
                                        </IconButton>
                                        <IconButton
                                            color="warning"
                                            onClick={() => onRenew(lic.licenseKey)}
                                        >
                                            <ReplayIcon />
                                        </IconButton>
                                        <IconButton
                                            color="error"
                                            onClick={() => onDeactivate(lic.licenseKey)}
                                        >
                                            <BlockIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} align="center">
                                    No licenses found
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            )}
        </Box>
    );
};

export default LicenseView;
