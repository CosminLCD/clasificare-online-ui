// src/components/PrivateRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children, roles }) => {
    const userString = localStorage.getItem('user');
    
    // 1. Dacă nu există user în storage -> Login
    if (!userString) {
        return <Navigate to="/login" />;
    }

    const user = JSON.parse(userString);
    
    // Dacă nu avem restricții de rol, permitem accesul (doar autentificare)
    if (!roles) {
        return children;
    }

    // 2. Extragem rolurile user-ului într-un format standard (array de string-uri)
    let userRoles = [];
    
    if (user.roles) {
        // Cazul 1: user.roles e un array de string-uri ["ROLE_ADMIN"]
        // Cazul 2: user.roles e un array de obiecte [{authority: "ROLE_ADMIN"}] (Cum trimite Spring Security uneori)
        if (typeof user.roles[0] === 'string') {
            userRoles = user.roles;
        } else if (user.roles[0] && user.roles[0].authority) {
            userRoles = user.roles.map(r => r.authority);
        }
    } else if (user.role) {
         // Cazul 3: user.role e un string simplu "ADMIN" sau "ROLE_ADMIN"
         userRoles = [user.role];
    } else if (user.authorities) {
        // Cazul 4: user.authorities (JWT decodat)
        userRoles = user.authorities.map(a => typeof a === 'string' ? a : a.authority);
    }

    // 3. Verificăm dacă user-ul are UNUL dintre rolurile cerute
    // Normalizăm totul (verificăm și cu "ROLE_" și fără)
    const hasRole = roles.some(requiredRole => {
        return userRoles.includes(requiredRole) || 
               userRoles.includes("ROLE_" + requiredRole) ||
               userRoles.includes(requiredRole.replace("ROLE_", ""));
    });

    if (!hasRole) {
        console.warn("Access denied. User roles:", userRoles, "Required:", roles);
        return <Navigate to="/" />;
    }

    return children;
};

export default PrivateRoute;