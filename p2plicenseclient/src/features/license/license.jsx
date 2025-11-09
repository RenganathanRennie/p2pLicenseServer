import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchLicenses,
    registerLicense,
    renewLicense,
    deactivateLicense,
    validateLicense,

} from './licenseSlice';
import LicenseView from './LicenseView';

const License = () => {
    const dispatch = useDispatch();
    const { licenses, loading, message } = useSelector((state) => state.license);

    const [formData, setFormData] = useState({ name: '', email: '' });
    const [licenseKeyInput, setLicenseKeyInput] = useState('');

    useEffect(() => {
        dispatch(fetchLicenses());
    }, [dispatch]);

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => dispatch(clearMessage()), 4000);
            return () => clearTimeout(timer);
        }
    }, [message, dispatch]);

    const handleChangeForm = (e) => {
         console.log('dsdsfsfsdfsdf handleChangeForm');
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = () => {
      console.log('dsdsfsfsdfsdf handleRegister' );
        dispatch(registerLicense(formData));
        setFormData({ name: '', email: '' });
    };

    const handleValidate = (key) => {
        dispatch(validateLicense(key || licenseKeyInput));
    };

    const handleRenew = (key) => {
        dispatch(renewLicense(key || licenseKeyInput));
    };

    const handleDeactivate = (key) => {
        dispatch(deactivateLicense(key || licenseKeyInput));
    };

    return (
        <LicenseView
            licenses={licenses}
            loading={loading}
            message={message}
            formData={formData}
            licenseKey={licenseKeyInput}
            onChangeForm={handleChangeForm}
            onChangeKey={(e) => setLicenseKeyInput(e.target.value)}
            onRegister={handleRegister}
            onValidate={handleValidate}
            onRenew={handleRenew}
            onDeactivate={handleDeactivate}
        />
    );
};

export default License;
