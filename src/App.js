// src/App.js
import React from 'react';
// --- MODIFICARE AICI: Am adăugat 'Navigate' la importuri ---
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage'; // Poți șterge asta dacă nu îl mai folosești
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';
import AdminRoute from './guards/AdminRoute';
import ManageQuizPage from './pages/ManageQuizPage';
import './App.css'; 
import AdminResultsPage from './pages/AdminResultsPage';
// import PrivateRoute from './components/PrivateRoute'; // Nu pare să fie folosit aici, poți șterge dacă vrei
import RegisterPage from './pages/RegisterPage';

function App() {
  return (
    <Router>
      <Navbar /> 
      <div className="container"> 
        <Routes>
          
          {/* Redirecționare automată */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/quiz/:id" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          
           <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/quiz/:quizId" element={<ManageQuizPage />} />
            <Route path="/admin/results" element={<AdminResultsPage />} />
          </Route>

          <Route path="*" element={<h2>404: Page Not Found</h2>} /> 
        </Routes>
      </div>
    </Router>
  );
}
export default App;