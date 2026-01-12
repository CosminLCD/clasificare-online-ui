// src/guards/AdminRoute.js
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthService from '../services/auth.service';

const AdminRoute = () => {
    const roles = AuthService.getRolesFromToken();
    const isAdmin = roles.includes('ROLE_ADMIN');

    // Dacă e admin, arată componenta copil (folosind <Outlet />).
    // Dacă nu, redirecționează-l către pagina principală.
    return isAdmin ? <Outlet /> : <Navigate to="/" />;
};

export default AdminRoute;