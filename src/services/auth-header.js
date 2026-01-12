// src/services/auth-header.js
export default function authHeader() {
    const user = JSON.parse(localStorage.getItem('user'));

    if (user && user.token) {
        console.log('Auth Header Token:', user.token); // Debugging line
        return { Authorization: 'Bearer ' + user.token };
    } else {
        return {};
    }
}