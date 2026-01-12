// src/pages/LoginPage.js
import React, { useState } from 'react';
import AuthService from '../services/auth.service';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleLogin = (e) => {
        e.preventDefault(); // Previne reîncărcarea paginii la submit

        setMessage('');
        setLoading(true);

        AuthService.login(username, password).then(
            () => {
                // Redirect la o altă pagină, ex: homepage
                window.location.href = "/"; // Simplu pentru început
            },
            (error) => {
                const resMessage =
                    (error.response &&
                        error.response.data &&
                        error.response.data.message) ||
                    error.message ||
                    error.toString();

                setLoading(false);
                setMessage("Login failed: " + resMessage);
            }
        );
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <div>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <button disabled={loading}>
                        {loading && <span>Loading...</span>}
                        {!loading && <span>Login</span>}
                    </button>
                </div>
                {message && <div>{message}</div>}
            </form>
        </div>
    );
};

export default LoginPage;