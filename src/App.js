// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';
import AdminRoute from './guards/AdminRoute';
import ManageQuizPage from './pages/ManageQuizPage';
import './App.css'; // Importă CSS

function App() {
  return (
    <Router>
      <Navbar /> {/* Bara de navigare apare pe toate paginile */}
      <div className="container"> {/* Container pentru conținut */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/quiz/:id" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          
           <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/quiz/:quizId" element={<ManageQuizPage />} />
          </Route>
          <Route path="*" element={<h2>404: Page Not Found</h2>} /> 
        </Routes>
      </div>
    </Router>
  );
}
export default App;