// src/pages/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import QuizService from '../services/quiz.service';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [evaluationType, setEvaluationType] = useState('PUNCTAJ');

    const fetchQuizzes = () => {
        QuizService.getAllQuizzes().then(response => setQuizzes(response.data));
    };

    useEffect(() => {
        fetchQuizzes();
    }, []);

    const handleCreateQuiz = (e) => {
        e.preventDefault();
        
        // Debug: Verificăm token-ul
        const user = JSON.parse(localStorage.getItem('user'));
        console.log('User from localStorage:', user);
        if (user && user.token) {
            try {
                const decoded = JSON.parse(atob(user.token.split('.')[1]));
                console.log('Decoded JWT Token:', decoded);
            } catch (e) {
                console.error('Failed to decode token:', e);
            }
        }
        
        const quizData = { title, description, evaluationType };
        console.log('Creating quiz with data:', quizData);
        
        QuizService.createQuiz(quizData).then(() => {
            fetchQuizzes(); // Reîncarcă lista
            // Resetează formularul
            setTitle('');
            setDescription('');
        }).catch(error => {
            console.error('Failed to create quiz:', error);
            alert('Failed to create quiz. Check console for details.');
        });
    };

    const handleDeleteQuiz = (id) => {
        if (window.confirm('Are you sure you want to delete this quiz?')) {
            QuizService.deleteQuiz(id).then(() => {
                fetchQuizzes(); // Reîncarcă lista
            });
        }
    };

    return (
        <div className="admin-dashboard">
            <div className="dashboard-header">
                <h1>Admin Dashboard</h1>
                <Link to="/admin/results" className="view-results-button">
                    View All User Results
                </Link>
            </div>

            {/* Formular de Creare Quiz */}
            <div className="create-quiz-section">
                <h3>Create New Quiz</h3>
                <form onSubmit={handleCreateQuiz} className="quiz-form">
                    <input 
                        type="text" 
                        placeholder="Quiz Title" 
                        value={title} 
                        onChange={e => setTitle(e.target.value)} 
                        required 
                    />
                    <textarea 
                        placeholder="Quiz Description" 
                        value={description} 
                        onChange={e => setDescription(e.target.value)} 
                        required
                    ></textarea>
                    <select 
                        value={evaluationType} 
                        onChange={e => setEvaluationType(e.target.value)}
                    >
                        <option value="PUNCTAJ">Punctaj</option>
                        <option value="NOTE">Note</option>
                        <option value="CATEGORII">Categorii</option>
                    </select>
                    <button type="submit" className="create-button">Create Quiz</button>
                </form>
            </div>

            <hr className="quiz-divider" />

            {/* Listă de Quiz-uri Existente */}
            <div className="manage-quizzes-section">
                <h3>Manage Quizzes</h3>
                <div className="quiz-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {quizzes.length > 0 ? (
                                quizzes.map(quiz => (
                                    <tr key={quiz.id}>
                                        <td>
                                            <Link to={`/admin/quiz/${quiz.id}`} className="quiz-link">
                                                {quiz.title}
                                            </Link>
                                        </td>
                                        <td>
                                            <button 
                                                onClick={() => handleDeleteQuiz(quiz.id)} 
                                                className="delete-button"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="2" className="no-quizzes">No quizzes created yet</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;