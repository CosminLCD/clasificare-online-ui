// src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import QuizService from '../services/quiz.service';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        // Această funcție se execută o singură dată, la încărcarea componentei
        QuizService.getAllQuizzes().then(
            (response) => {
                setQuizzes(response.data);
            },
            (error) => {
                const resMessage =
                    (error.response && error.response.data && error.response.data.message) ||
                    error.message ||
                    error.toString();
                setError(resMessage);
            }
        );
    }, []); // [] asigură că useEffect rulează o singură dată

    return (
        <div>
            <h2>Available Quizzes</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {quizzes.length > 0 ? (
                <ul>
                    {quizzes.map((quiz) => (
                        <li key={quiz.id}>
                            <h3>{quiz.title}</h3>
                            <p>{quiz.description}</p>
                            <Link to={`/quiz/${quiz.id}`}>Start Quiz</Link> {/* Funcționalitatea va fi adăugată mai târziu */}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No quizzes available at the moment.</p>
            )}
        </div>
    );
};

export default HomePage;