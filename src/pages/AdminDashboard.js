// src/pages/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import QuizService from '../services/quiz.service';
import { Link } from 'react-router-dom'; // IMPORTĂ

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
        const quizData = { title, description, evaluationType };
        QuizService.createQuiz(quizData).then(() => {
            fetchQuizzes(); // Reîncarcă lista
            // Resetează formularul
            setTitle('');
            setDescription('');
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
        <div>
            <h1>Admin Dashboard</h1>

            {/* Formular de Creare Quiz */}
            <form onSubmit={handleCreateQuiz}>
                <h3>Create New Quiz</h3>
                <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
                <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required></textarea>
                <select value={evaluationType} onChange={e => setEvaluationType(e.target.value)}>
                    <option value="PUNCTAJ">Punctaj</option>
                    <option value="NOTE">Note</option>
                    <option value="CATEGORII">Categorii</option>
                </select>
                <button type="submit">Create Quiz</button>
            </form>

            <hr />

            {/* Listă de Quiz-uri Existente */}
            <h3>Manage Quizzes</h3>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {quizzes.map(quiz => (
                        <tr key={quiz.id}>
                            <td>
                                {/* AICI ESTE MODIFICAREA */}
                                <Link to={`/admin/quiz/${quiz.id}`}>{quiz.title}</Link>
                            </td>
                            <td>
                                <button onClick={() => handleDeleteQuiz(quiz.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminDashboard;