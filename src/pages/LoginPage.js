// src/pages/LoginPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/auth.service';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

     const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        
        try {
            await AuthService.login(username, password);
            
            // Obținem rolurile din token-ul JWT decodat
            const roles = AuthService.getRolesFromToken();
            console.log('User Roles from Token:', roles); // Debug log

            if (roles && roles.includes('ROLE_ADMIN')) {
                console.log('Redirecting to admin dashboard...'); // Debug log
                navigate('/admin'); // Adminii merg la Dashboard
            } else {
                console.log('Redirecting to home...'); // Debug log
                navigate('/home');  // Ceilalți merg la Home
            }
        } catch (err) {
            const resMessage =
                (err.response && err.response.data && err.response.data.message) ||
                err.message ||
                err.toString();
            setMessage(resMessage);
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Welcome Back</h2>
                <form onSubmit={handleLogin} className="login-form">
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <button type="submit" className="login-button" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    {message && <div className="error-message">{message}</div>}
                    <div className="register-link-section">
                        <p>Don't have an account?</p>
                        <Link to="/register">
                            <button type="button" className="register-button">
                                Create Account
                            </button>
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;