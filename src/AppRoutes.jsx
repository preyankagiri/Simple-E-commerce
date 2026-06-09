import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './components/Dashboard';
import Home from './pages/Home';
import Product from './pages/Product';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import PrivateRoute from './pages/PrivateRoute';

export default function AppRoutes() {
    return (
        <Routes>
            {/* Public login page */}
            <Route path="/login" element={<Login />} />

            {/* Protected dashboard pages */}
            <Route element={<PrivateRoute />}>
                <Route path="/" element={<Dashboard />}>
                    <Route index element={<Home />} />       {/* default page */}
                    <Route path="products" element={<Product />} />
                    <Route path="analytics" element={<Analytics />} />
                    <Route path="settings" element={<Settings />} />
                </Route>
            </Route>
        </Routes>
    );
}
