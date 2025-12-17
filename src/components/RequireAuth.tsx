import React from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAppSelector } from '../app/hooks';
import { CircularProgress, Box } from '@mui/material';
import { Role } from '../features/auth/authTypes';

interface RequireAuthProps {
    children: React.ReactNode;
    allowedRoles?: Role[];
}

export default function RequireAuth({ children, allowedRoles }: RequireAuthProps) {
    const { user, isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
    const location = useLocation();

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
}
