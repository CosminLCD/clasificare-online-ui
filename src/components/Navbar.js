// src/components/Navbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/auth.service';

const Navbar = () => {
    const navigate = useNavigate();
    const currentUser = AuthService.getCurrentUser();
    const roles = AuthService.getRolesFromToken();
    const isAdmin = roles.includes('ROLE_ADMIN');

    const handleLogout = () => {
        AuthService.logout();
        navigate('/login');
        window.location.reload();
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-brand">Clasificare Online</Link>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                {isAdmin && <li><Link to="/admin">Admin Dashboard</Link></li>}
                {currentUser ? (
                    <li><a href="/login" onClick={handleLogout}>Logout</a></li>
                ) : (
                    <li><Link to="/login">Login</Link></li>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;