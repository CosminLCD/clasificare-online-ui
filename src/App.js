// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard'; // Importă
import AdminRoute from './guards/AdminRoute';       // Importă
import QuizPage from './pages/QuizPage'; 
import ResultPage from './pages/ResultPage';

function App() {
  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/admin">Admin Dashboard</Link></li> {/* Adaugă link */}
          </ul>
        </nav>
        <hr />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/quiz/:id" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          
          {/* Rută Protejată */}
          <Route path="/admin" element={<AdminRoute />}>
            <Route path="" element={<AdminDashboard />} />
          </Route>

        </Routes>
      </div>
    </Router>
  );
}

export default App;