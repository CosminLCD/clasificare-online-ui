// src/pages/HomePage.js
import React, { useState, useEffect } from 'react'; // Păstrează importurile
import QuizService from '../services/quiz.service';
import QuizCard from '../components/QuizCard';
import './HomePage.css';

const HomePage = () => {
    // --- PARTEA CARE LIPSEA ---
    // Preluăm declararea stărilor și logica useEffect din prima ta versiune
    const [quizzes, setQuizzes] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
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
    }, []);
    // --- SFÂRȘITUL PĂRȚII CARE LIPSEA ---


    // Acum urmează partea de afișare (JSX) din a doua versiune
    return (
        <div>
            <h2>Available Quizzes</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div className="quiz-list">
                {quizzes.length > 0 ? (
                    quizzes.map((quiz) => (
                       <QuizCard key={quiz.id} quiz={quiz} />
                    ))
                ) : (
                    <p>No quizzes available at the moment.</p>
                )}
            </div>
        </div>
    );
};

export default HomePage;