import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { isAuthenticated } from './Auth';

export default function PrivateRoute() {
    // If logged in, render children via Outlet, else redirect to login
    console.log('isauthenticated', isAuthenticated())
    return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
}
