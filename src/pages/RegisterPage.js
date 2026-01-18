// src/pages/RegisterPage.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './RegisterPage.css';

const RegisterPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('GUEST'); // Default e Guest
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            // Trimitem și rolul selectat către backend
            await axios.post('http://localhost:8080/api/auth/register', { 
                username, 
                password,
                role 
            });
            alert("Registration successful! Please login.");
            navigate('/login');
        } catch (err) {
            setError(err.response?.data || "Registration failed");
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <h2>Create Account</h2>
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleRegister} className="register-form">
                    <div className="form-group">
                        <label>Username</label>
                        <input 
                            type="text" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            placeholder="Choose a username"
                            required 
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            placeholder="Choose a password"
                            required 
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>I want to be a</label>
                        <select 
                            value={role} 
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="GUEST">Student (User)</option>
                            <option value="ADMIN">Professor (Admin)</option>
                        </select>
                    </div>

                    <button type="submit" className="register-submit-button">Register</button>
                </form>
                <p className="login-link-section">
                    Already have an account? <Link to="/login">Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;