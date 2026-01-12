// src/services/auth.service.js
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/auth/';

const login = (username, password) => {
    return axios.post(API_URL + 'login', {
        username,
        password
    }).then(response => {
        if (response.data.token) {
            // Salvăm token-ul în localStorage-ul browserului
            console.log('Login Response Token:', response.data.token); // Debugging line
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    });
};

const logout = () => {
    localStorage.removeItem('user');
};

const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('user'));
};

// Vom adăuga register mai târziu
// Helper pentru a decoda token-ul și a vedea rolul
// ATENȚIE: Aceasta este o decodare simplă, nu o validare criptografică.
// Validarea se face pe server. Aici doar "citim" ce e în token.
const getRolesFromToken = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
        try {
            const decodedToken = JSON.parse(atob(user.token.split('.')[1]));
            // În UserDetailsServiceImpl am setat autoritățile. Spring Security le pune în câmpul "authorities".
            // În Spring Boot 3, rolurile pot fi în câmpul 'roles' sau 'authorities' în funcție de configurare.
            // Verifică token-ul pe jwt.io pentru a fi sigur de numele câmpului.
            // Să presupunem că sunt în 'authorities'.
             const roles = decodedToken.authorities; // sau decodedToken.roles
             return roles || [];
        } catch (e) {
            return [];
        }
    }
    return [];
};


// ... funcțiile login, logout etc.
// ... funcțiile login, logout etc.

const AuthService = { // <-- Creează o variabilă
    login,
    logout,
    getCurrentUser,
    getRolesFromToken,
};

export default AuthService; // <-- Exportă variabila